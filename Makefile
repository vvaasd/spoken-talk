# По умолчанию используем базовый .env
ENV_FILE := .env

# Если существует файл .env.production (мы на проде), меняем таргет и экспортируем
ifneq (,$(wildcard ./.env.production))
	ENV_FILE := .env.production
	include .env.production
	export
else
	include .env
	export
endif

IMAGE_NAME := $(REGISTRY)/$(COMPOSE_PROJECT_NAME)

.PHONY: build build-no-cache push release up down stop logs restart clean

COMPOSE_CMD := docker compose --env-file $(ENV_FILE)

# --- Сборка и Пуш ---
build:
	$(COMPOSE_CMD) build

build-no-cache:
	$(COMPOSE_CMD) build --no-cache

push:
	$(COMPOSE_CMD) push

release: build push

# --- Управление через Docker Compose ---
up:
	$(COMPOSE_CMD) up -d

build-up: build up

down:
	$(COMPOSE_CMD) down

stop:
	$(COMPOSE_CMD) stop

logs:
	$(COMPOSE_CMD) logs -f

restart: down up

clean: down
	docker rmi $(IMAGE_NAME):$(TAG) || true
