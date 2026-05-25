from rest_framework import serializers

from .models import Empleado


class EmpleadoSerializer(serializers.ModelSerializer):
	class Meta:
		model = Empleado
		fields = [
			'id',
			'dni',
			'nombres',
			'apellidos',
			'cargo',
			'salario',
			'fecha_contratacion',
			'telefono',
			'correo',
			'activo',
			'creado_en',
			'actualizado_en',
		]
		extra_kwargs = {
			'id': {'read_only': True},
			'creado_en': {'read_only': True},
			'actualizado_en': {'read_only': True},
		}

	def validate_dni(self, value):
		value = value.strip()
		if not value:
			raise serializers.ValidationError('El DNI es obligatorio.')
		return value

	def validate_nombres(self, value):
		value = value.strip()
		if not value:
			raise serializers.ValidationError('Los nombres son obligatorios.')
		return value

	def validate_apellidos(self, value):
		value = value.strip()
		if not value:
			raise serializers.ValidationError('Los apellidos son obligatorios.')
		return value

	def validate_cargo(self, value):
		value = value.strip()
		if not value:
			raise serializers.ValidationError('El cargo es obligatorio.')
		return value

	def validate_salario(self, value):
		if value <= 0:
			raise serializers.ValidationError('El salario debe ser mayor que 0.')
		return value