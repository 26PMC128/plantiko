import re
from django import forms
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db.models import Q
from .models import UserProfile

class RegistrationForm(forms.Form):
    name = forms.CharField(
        max_length=255, 
        required=True, 
        error_messages={'required': 'Full name is required.'}
    )
    email = forms.CharField(
        required=False
    )
    username = forms.CharField(
        required=False
    )
    phone = forms.CharField(
        max_length=50, 
        required=False
    )
    date_of_birth = forms.DateField(
        required=True,
        input_formats=['%Y-%m-%d', '%d/%m/%Y', '%d-%m-%Y', '%m/%d/%Y'],
        error_messages={
            'required': 'Date of birth is required.',
            'invalid': 'Enter a valid date of birth (YYYY-MM-DD).'
        }
    )
    role = forms.CharField(
        required=False
    )
    password = forms.CharField(
        required=True, 
        error_messages={'required': 'Password is required.'}
    )
    confirm_password = forms.CharField(
        required=False
    )

    def clean_name(self):
        name = self.cleaned_data.get('name', '').strip()
        if not name:
            raise ValidationError("Full name is required.")
        return name

    def clean_email(self):
        email = self.cleaned_data.get('email', '').strip().lower()
        if email:
            try:
                validate_email(email)
            except ValidationError:
                raise ValidationError("Enter a valid email address format (e.g. user@example.com).")
        return email

    def clean_date_of_birth(self):
        dob = self.cleaned_data.get('date_of_birth')
        if not dob:
            raise ValidationError("Date of birth is required.")
        from datetime import date
        today = date.today()
        if dob > today:
            raise ValidationError("Date of birth cannot be in the future.")
        return dob

    def clean_role(self):
        role = self.cleaned_data.get('role', 'customer')
        if not role:
            role = 'customer'
        role = str(role).strip().lower()
        if role in ['admin', 'gardener', 'seller']:
            return 'gardener'
        return 'customer'

    def clean_password(self):
        password = self.cleaned_data.get('password', '').strip()
        if not password:
            raise ValidationError("Password is required.")
        return password

    def clean(self):
        cleaned_data = super().clean()
        username = cleaned_data.get('username', '').strip()
        email = cleaned_data.get('email', '').strip().lower()
        name = cleaned_data.get('name', '').strip()
        password = cleaned_data.get('password')
        confirm_password = cleaned_data.get('confirm_password', '').strip()

        identifier = email or username or (name.lower().replace(' ', '_') if name else '')
        if not identifier:
            self.add_error('email', "Email address or username is required.")

        # Check duplicate username or email in UserProfile
        query = Q()
        if username:
            query |= Q(username__iexact=username)
        if email:
            query |= Q(email__iexact=email) | Q(username__iexact=email)
        if identifier:
            query |= Q(username__iexact=identifier)

        if query and UserProfile.objects.filter(query).exists():
            err_msg = f"Username or email address is already taken. Please choose a different one."
            if email and UserProfile.objects.filter(email__iexact=email).exists():
                self.add_error('email', err_msg)
            else:
                self.add_error('username', err_msg)

        if password and confirm_password and password != confirm_password:
            self.add_error('confirm_password', "Password and confirm password do not match.")

        return cleaned_data


class LoginForm(forms.Form):
    email = forms.CharField(required=False)
    username = forms.CharField(required=False)
    password = forms.CharField(
        required=True, 
        error_messages={'required': 'Password is required.'}
    )
    role = forms.CharField(required=False)

    def clean(self):
        cleaned_data = super().clean()
        email = cleaned_data.get('email', '').strip()
        username = cleaned_data.get('username', '').strip()
        if not email and not username:
            self.add_error('email', "Email address or username is required.")
        return cleaned_data
