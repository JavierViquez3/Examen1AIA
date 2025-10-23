- Integrantes del proyecto
  Mathias Calderon Vasquez
  Samuel Villalobos Bonilla
  Javier Viquez Barrientos

- Descripción de la idea del proyecto
  El proyecto consiste en desarrollar un sistema de detección automática de correos electrónicos spam utilizando Python y técnicas básicas de procesamiento de lenguaje natural (NLP). A partir de un conjunto de correos simulados que imitan mensajes reales de plataformas como Gmail o Outlook, el modelo aprende a reconocer patrones comunes en los correos no deseados —como promociones falsas, enlaces sospechosos o frases de urgencia— y los diferencia de mensajes legítimos o personales.

  El proyecto se basa en la aplicación de técnicas de aprendizaje automático (Machine Learning) para la detección de correos electrónicos spam. Se utiliza el algoritmo Naive Bayes Multinomial, uno de los modelos más comunes en clasificación de texto, debido a su simplicidad y efectividad con datos representados como frecuencias de palabras. El enfoque de Bolsa de Palabras (Bag of Words) permite transformar los mensajes en vectores numéricos, donde cada columna representa la frecuencia de un término dentro del correo. Mediante este proceso, el modelo aprende a reconocer patrones lingüísticos que suelen aparecer en correos fraudulentos, como palabras de urgencia ("free", "click here", "offer") o estructuras típicas de campañas automatizadas, diferenciándolos de correos legítimos o personales.

- Resumen teórico

  - Tecnologías
    Algunas de las tecnologias utilizadas en este proyecto son:
    Frontend:
    Vite + React + javascript + tailwindcss
    Backend:
    Python 3 + Librerias como: Numpy, scikit-learn, pandas, NLTK y CountVectorizer

  - Diseño
    1.Generación del dataset (emails.csv) 2.Se crean 5000 correos simulados con estructuras similares a Gmail/Outlook. 3.Cada mensaje está etiquetado como spam o ham (no spam). 4.Preprocesamiento del texto 5.Eliminación de puntuación. 6.Conversión a minúsculas. 7.Remoción de stopwords (palabras sin valor semántico). 8.Vectorización (Bag of Words) 9.Se convierte cada mensaje en una matriz de conteo de palabras. 10.Entrenamiento del modelo 11.Se aplica el algoritmo MultinomialNB() sobre los datos vectorizados. 12.Evaluación del rendimiento 13.Se usan métricas como precision, recall, f1-score y accuracy para medir la calidad del modelo.

  - Avance
    Actualmente se cuenta con un 45-50% del objetivo propuesto por el equipo para la MVP (minima version viable) del producto. Faltando la creacion de la logica del frontend y la conexion con el backend, como la implementacion de las distintas APIs para la conexion de correos electronicos dadas por Google Cloud y Azure para Gmail y Outlook respectivamente.

  - Obstáculos
    Obstaculos Encontrados Dataset artificialmente perfecto: al inicio, el modelo alcanzaba 100% de precisión, lo que indicaba que los datos eran demasiado simples o poco ambiguos. Balanceo de clases: fue necesario mantener una proporción equitativa entre correos spam y ham para evitar sesgo en el entrenamiento. Ruido lingüístico: los mensajes reales de correo contienen errores, enlaces, firmas o emojis que complican la limpieza del texto. Dependencias externas: librerías como nltk requieren descargas adicionales (stopwords) que deben gestionarse correctamente.

  - Conclusiones
    Conclusiones El proyecto demuestra que es posible construir un sistema de clasificación de spam funcional con herramientas accesibles de Python y un enfoque sencillo de procesamiento de texto. El algoritmo Naive Bayes, a pesar de su simplicidad, logra resultados muy precisos cuando los datos están correctamente preparados. Este ejercicio permite comprender los principios detrás de los filtros de correo reales, y resalta la importancia del preprocesamiento y la calidad del dataset en modelos de Machine Learning. Como mejora futura, se podrían emplear técnicas más avanzadas como TF-IDF, redes neuronales o modelos de lenguaje (transformers) para capturar un entendimiento más profundo del contexto de los mensajes.

- Instrucciones para ejecutar el código

  1. Clonar el repositorio:
  ```bash
  git clone https://github.com/JavierViquez3/Examen1AIA.git
  cd Examen1AIA
  ```

  2. Instalar las dependencias:
  ```bash
  npm install
  ```

  3. Ejecutar el servidor de desarrollo:
  ```bash
  npm run dev
  ```

  4. Abrir el navegador en:
  http://localhost:5173/

  Algunos de los endpoints que pueden visitar son:
  - `/` - Página principal
  - `/login` - Inicio de sesión
  - `/register` - Registro
  - `/inbox` - Bandeja de entrada
  - `/settings` - Configuración
