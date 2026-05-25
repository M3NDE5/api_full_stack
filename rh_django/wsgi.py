"""
WSGI config for rh_django project.
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'rh_django.settings')

application = get_wsgi_application()