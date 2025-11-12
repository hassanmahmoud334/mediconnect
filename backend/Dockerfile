FROM python:3.11-slim
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/ ./backend/
ENV PYTHONUNBUFFERED=1
CMD ["sh", "-c", "cd backend && python manage.py migrate --noinput && gunicorn medical_backend.wsgi:application --bind 0.0.0.0:8000 --workers 3"]
