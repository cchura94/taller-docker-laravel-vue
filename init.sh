echo "Levantando CONTENEDORES DE DOCKER"
cd backend_inventario_cv_laravel

docker compose up -d --build

docker compose exec -T backend_laravel cp .env.example .env
docker compose exec -T backend_laravel composer install
docker compose exec -T backend_laravel php artisan key:generate
docker compose exec -T backend_laravel php artisan optimize
docker compose exec -T backend_laravel php artisan migrate:fresh
docker compose exec -T backend_laravel php artisan db:seed

docker compose exec -T backend_laravel php -v

echo "Los contenedores están funcionando correctamente..."