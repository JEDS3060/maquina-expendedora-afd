# Simulador de Máquina Expendedora (AFD) 🍬

Este proyecto consiste en el desarrollo de una aplicación web que modela el comportamiento de una máquina expendedora de dulces mediante un **Autómata Finito Determinista (AFD)**. El proyecto integra la teoría de lenguajes formales con desarrollo web moderno.

## 🚀 Objetivo
Diseñar y programar un sistema capaz de procesar una secuencia de entradas (monedas/crédito) y transicionar entre estados lógicos hasta alcanzar un estado de aceptación (entrega del producto).

## 🛠️ Tecnologías Utilizadas
* **Lógica Formal:** [JFLAP](http://www.jflap.org/) para el diseño y validación del modelo AFD.
* **Lenguajes:** JavaScript (ES6+), HTML5, CSS3.
* **Metodología:** Basado en diagramas de transición de estados.

## 📋 Características del Proyecto
* **Validación de Transiciones:** Manejo estricto de estados para evitar entradas no permitidas.
* **Interfaz Dinámica:** Manipulación del DOM para mostrar el estado actual del autómata en tiempo real.
* **Visualización de Lógica:** Inclusión del archivo fuente `.jflap` para revisión técnica del diseño.

## 📖 Cómo funciona el Autómata
El sistema sigue la siguiente lógica formal:
1.  **Estado Inicial ($q_0$):** Máquina en espera de crédito.
2.  **Alfabeto ($\Sigma$):** {Moneda_5, Moneda_10, Seleccion_Producto}.
3.  **Transiciones:** Cada entrada dispara un cambio de estado calculado.
4.  **Estado Final ($q_f$):** Entrega de producto y retorno al estado inicial.

## 📂 Estructura del Repositorio
* `/src`: Contiene la lógica en JavaScript y estilos CSS.
* `/docs`: Capturas de pantalla del diseño en JFLAP.
* `maquina_expendedora.jflap`: Archivo de diseño original.

---
Proyectado desarrollado para la materia de **Teoría de Autómatas** - UNAM FES Aragón.
