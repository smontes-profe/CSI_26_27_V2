# Modelo entidad-relación

```mermaid
erDiagram
    tasks {
        BIGINT id PK "Sin signo y autoincremental"
        VARCHAR text "Hasta 255 caracteres"
        BOOLEAN completed "Por defecto: false"
        TIMESTAMP created_at "Puede ser nulo"
        TIMESTAMP updated_at "Puede ser nulo"
    }
```