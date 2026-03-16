ifneq (,$(wildcard ./.env.production))
    include .env.production
    export
endif

IMAGE_NAME := $(REGISTRY)/$(COMPOSE_PROJECT_NAME)

.PHONY: build build-no-cache push release up down stop logs restart clean

# --- Сборка и Пуш ---
build:
	docker compose build

build-no-cache:
	docker compose build --no-cache

push:
	docker compose push

release: build push

# --- Управление через Docker Compose ---
up:
	docker compose up -d

# Остановить и удалить контейнеры, сети
down:
	docker compose down

# Просто остановить (без удаления контейнера)
stop:
	docker compose stop

# Логи
logs:
	docker compose logs -f

# Перезапуск (остановка, удаление, поднятие заново)
restart: down up

# Полная очистка: останавливаем compose и удаляем собранный образ
clean: down
	docker rmi $(IMAGE_NAME):$(TAG) || true
