# Cocktail Explorer + AI Bartender

Una aplicación web moderna para entusiastas de la coctelería que combina la base de datos de **TheCocktailDB** con la potencia de la inteligencia artificial de **NVIDIA**.

## Características

*   **Búsqueda Dinámica:** Localiza bebidas rápidamente filtrando por **ingredientes** o **categorías** (Tragos cortos, Cócteles, Shakes, etc.).
*   **Consultas Detalladas:** Información completa sobre cristalería, preparación e ingredientes para cada receta.
*   **Persistencia:** Utiliza `LocalStorage` para que tus favoritos se mantengan guardados incluso si cierras el navegador.
    **Pestaña Dedicada:** Sección exclusiva para visualizar y gestionar tu colección personal de recetas.
*   **AI Bartender Tab:** Una sección exclusiva de chat donde puedes pedir recetas personalizadas o consejos técnicos.
    *   **Modelo:** `Nemotron 3 Nano Omni` (NVIDIA).
    *   **Contexto:** La IA está configurada bajo el perfil de un **Bartender con 50 años de experiencia**, garantizando respuestas profesionales y estrictamente enfocadas en el mundo de las bebidas.

## Stack Tecnológico

*   **Frontend:** React.js / Typecript
*   **Estilos:** Tailwind CSS
*   **Consumo de API:** [TheCocktailDB API](https://www.thecocktaildb.com/api.php)
*   **IA:** NVIDIA Nemotron 3 Nano Omni (Free Tier)

## Configuración del Sistema (AI)

Para evitar respuestas fuera de contexto y mantener la utilidad del asistente, se utiliza el siguiente *System Prompt*:

> *"Eres un bartender que tiene 50 años de experiencia. Todo lo que te pidan, debe ser enfocado a recetas de bebidas."*

## Instalación

1.  Clona este repositorio:
    ```bash
    git clone [https://github.com/tu-usuario/tu-repositorio.git](https://github.com/tu-usuario/tu-repositorio.git)
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```
    
---
Desarrollado con <3 por [GerardoARHernández]