from django import forms

from .models import Empleado


class EmpleadoForm(forms.ModelForm):
    class Meta:
        model = Empleado
        fields = [
            'nombre',
            'departamento',
            'sueldo',
        ]
        widgets = {
            'nombre': forms.TextInput(attrs={'class': 'input', 'placeholder': 'Nombre'}),
            'departamento': forms.TextInput(attrs={'class': 'input', 'placeholder': 'Departamento'}),
            'sueldo': forms.NumberInput(attrs={'class': 'input', 'step': '0.01', 'min': '0'}),
        }
        labels = {
            'nombre': 'Nombre',
            'departamento': 'Departamento',
            'sueldo': 'Sueldo',
        }