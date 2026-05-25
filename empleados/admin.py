from django.contrib import admin

from .models import Empleado


@admin.register(Empleado)
class EmpleadoAdmin(admin.ModelAdmin):
	list_display = ('id', 'dni', 'nombres', 'apellidos', 'cargo', 'salario', 'activo')
	search_fields = ('dni', 'nombres', 'apellidos', 'cargo', 'correo')
	list_filter = ('activo', 'cargo')
	ordering = ('apellidos', 'nombres')
