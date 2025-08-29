# Lottery DApp - Fullstack Project

Este proyecto es una aplicación descentralizada (DApp) de lotería construida con Solidity, Brownie, Python, Node.js y React.

## Estructura del Proyecto

```
.
├── backend/         # Servidor backend (Node.js/Express)
├── build/           # Archivos de compilación de contratos
├── chainInfo/       # Información de la blockchain
├── contracts/       # Contratos inteligentes (Solidity)
├── frontend/        # Aplicación frontend (React)
├── interfaces/      # Interfaces de contratos
├── reports/         # Reportes y análisis
├── scripts/         # Scripts de despliegue y utilidades (Python)
├── tests/           # Pruebas de contratos (Python)
├── brownie-config.yaml
├── package.json
└── .env
```

## Descripción

- **Contratos inteligentes:** El contrato principal es [`Lottery.sol`](contracts/Lottery.sol), que implementa la lógica de la lotería.
- **Backend:** El directorio [`backend/`](backend/) contiene un servidor Node.js para interactuar con los contratos y servir datos a la aplicación frontend.
- **Frontend:** La interfaz de usuario está en [`frontend/`](frontend/), creada con React.
- **Scripts:** Los scripts en [`scripts/`](scripts/) permiten desplegar y actualizar los contratos en la blockchain.
- **Pruebas:** Las pruebas unitarias e integrales están en [`tests/`](tests/).

## Requisitos

- Node.js >= 14.x
- Python >= 3.8
- Brownie
- Ganache (opcional para pruebas locales)
- MetaMask (para interactuar con la DApp)

## Instalación

### 1. Clonar el repositorio

```sh
git clone <URL-del-repo>
cd lotteryProject
```

### 2. Instalar dependencias del backend

```sh
cd backend
npm install
```

### 3. Instalar dependencias del frontend

```sh
cd ../frontend
npm install
```

### 4. Instalar dependencias de Python y Brownie

```sh
pip install -r requirements.txt
# o activar el entorno virtual en backend/.venvBackend si ya existe
```

## Uso

### Desplegar contratos

Desde la raíz del proyecto:

```sh
brownie run scripts/deployLottery.py
```

### Ejecutar el backend

```sh
cd backend
npm start
```

### Ejecutar el frontend

```sh
cd frontend
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Ejecutar pruebas

- **Contratos:**
  ```sh
  brownie test
  ```
- **Frontend:**
  ```sh
  cd frontend
  npm test
  ```

## Scripts útiles

- `scripts/deployLottery.py`: Despliega el contrato de lotería.
- `scripts/updateFrontEnd.py`: Actualiza la información del frontend con los datos del contrato desplegado.

## Variables de entorno

Configura los archivos `.env` en cada subproyecto (`backend/`, `frontend/`, raíz) según sea necesario para tus claves y endpoints.

## Licencia

MIT

---

> Proyecto fullstack de lotería en Ethereum con Brownie, Solidity, Python, Node.js
