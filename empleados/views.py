from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView

from .models import Empleado
from .serializers import EmpleadoSerializer


class EmpleadoListCreateAPIView(ListCreateAPIView):
	serializer_class = EmpleadoSerializer

	def get_queryset(self):
		queryset = Empleado.objects.all()
		termino = self.request.query_params.get('search', '').strip()

		if termino:
			queryset = queryset.filter(dni__icontains=termino) | queryset.filter(
				nombres__icontains=termino
			) | queryset.filter(
				apellidos__icontains=termino
			) | queryset.filter(
				cargo__icontains=termino
			)

		return queryset.order_by('apellidos', 'nombres')


class EmpleadoDetailAPIView(RetrieveUpdateDestroyAPIView):
	queryset = Empleado.objects.all()
	serializer_class = EmpleadoSerializer
