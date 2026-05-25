from django.db import models
from django.utils import timezone


class Empleado(models.Model):
	dni = models.CharField(max_length=20, unique=True)
	nombres = models.CharField(max_length=120)
	apellidos = models.CharField(max_length=120)
	cargo = models.CharField(max_length=100)
	salario = models.DecimalField(max_digits=12, decimal_places=2)
	fecha_contratacion = models.DateField(default=timezone.localdate)
	telefono = models.CharField(max_length=20, blank=True)
	correo = models.EmailField(blank=True)
	activo = models.BooleanField(default=True)
	creado_en = models.DateTimeField(auto_now_add=True)
	actualizado_en = models.DateTimeField(auto_now=True)

	class Meta:
		db_table = 'empleados'
		ordering = ['apellidos', 'nombres']
		verbose_name = 'Empleado'
		verbose_name_plural = 'Empleados'

	def __str__(self):
		return f'{self.nombres} {self.apellidos}'
