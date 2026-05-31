# Finanzas Personales - PWA

## 📱 Aplicación de Presupuesto y Flujo de Caja Personal

Finanzas Personales es una Progressive Web Application (PWA) diseñada para gestionar presupuestos y flujos de caja personales de manera intuitiva y fácil de usar desde cualquier dispositivo móvil.

## ✨ Características Principales

### 📊 Dashboard Inteligente
- **Resumen en Tiempo Real**: Visualiza tus ingresos, gastos, inversiones y efectivo disponible al instante
- **Cálculos Automáticos**: La app calcula automáticamente: `Ingresos - Gastos - Inversiones = Efectivo Disponible`
- **Filtros Flexibles**: Filtra por mes actual, mes anterior o rango de fechas personalizado
- **KPIs Visuales**: Tasa de ahorro/inversión con barra de progreso

### 💰 Registro de Movimientos
- **Ingresos**: Relación de dependencia, Intereses ganados, Otros ingresos, + 2 categorías personalizadas
- **Gastos**: Alimentación, Salud, Educación, Vestimenta, Cultura, Viajes, Arriendo, + 2 categorías personalizadas
- **Inversiones**: Aportes a Inversiones, + 1 categoría personalizada
- **Datos Flexibles**: Registra movimientos con fecha, categoría, monto y descripción opcional

### 📈 Análisis y Gráficos
- **Distribución de Gastos**: Gráfico de anillo mostrando el porcentaje de gastos por categoría
- **Evolución del Efectivo**: Gráfico de líneas que muestra la tendencia del efectivo disponible en el tiempo
- **Historial Completo**: Visualiza todos tus movimientos organizados por fecha

### 📥 Exportación de Datos
- **Descarga CSV**: Exporta todos tus movimientos en formato CSV para análisis externos
- **Compatibilidad**: Los datos exportados son fácilmente importables en Excel, Google Sheets, etc.
- **Formato Estructurado**: Incluye Fecha, Tipo, Categoría, Monto y Descripción

### 📲 Características PWA
- **Instalable**: Instala la app como aplicación nativa en tu teléfono
- **Offline First**: Funciona sin conexión a internet
- **Sincronización Automática**: Los datos se sincronizan cuando se recupera la conexión
- **Interfaz Responsiva**: Optimizada para uso con una sola mano en pantallas móviles

## 🚀 Instalación

### Opción 1: Web (Recomendado)
1. Abre la aplicación en tu navegador
2. En Chrome/Edge: Toca el icono de instalación en la barra de direcciones
3. En iOS Safari: Toca Compartir → "Añadir a pantalla de inicio"

### Opción 2: Desarrollo Local
```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/Finanzas-Personales.git
cd Finanzas-Personales

# Servir localmente (requiere Python 3)
python -m http.server 8000

# Abre en tu navegador
http://localhost:8000
```

## 📋 Estructura del Proyecto

```
Finanzas-Personales/
├── index.html              # Página principal
├── manifest.json           # Configuración PWA
├── sw.js                   # Service Worker
├── js/
│   ├── app.js             # Lógica principal
│   ├── db.js              # Gestión de base de datos (IndexedDB)
│   ├── ui.js              # Manipulación del DOM
│   ├── charts.js          # Integración de gráficos
│   └── utils.js           # Funciones auxiliares
├── styles/
│   ├── main.css           # Estilos globales
│   ├── dashboard.css      # Estilos del panel
│   ├── form.css           # Estilos del formulario
│   └── charts.css         # Estilos de gráficos
├── assets/                # Iconos y recursos
└── README.md             # Este archivo
```

## 🗄️ Base de Datos

La aplicación utiliza **IndexedDB** para almacenar datos localmente en el navegador:

### Estructura de una Transacción
```javascript
{
  id: number,              // ID único (autoincremento)
  type: string,            // 'income', 'expense' o 'investment'
  date: string,            // Formato: YYYY-MM-DD
  category: string,        // ID de la categoría
  amount: number,          // Monto en moneda local
  description: string,     // Texto opcional
  createdAt: string        // ISO timestamp
}
```

## 💡 Casos de Uso

1. **Presupuesto Personal**: Registra todos tus ingresos y gastos diarios
2. **Planificación Financiera**: Visualiza tu tasa de ahorro y evolución del efectivo
3. **Análisis de Gastos**: Identifica en qué categorías gastas más con los gráficos
4. **Auditoría Financiera**: Exporta datos para análisis profundo en Excel
5. **Metas de Ahorro**: Monitorea tu efectivo disponible para alcanzar metas

## 📊 Ejemplo de Flujo de Caja

```
Ingresos Totales:           $3,000
- Gastos Totales:           $1,500
- Inversiones:              $500
= Efectivo Disponible:      $1,000

Tasa de Ahorro:             16.7% (Inversiones / Ingresos)
```

## 🔐 Privacidad y Seguridad

- ✅ **Datos Locales**: Todos los datos se almacenan localmente en tu dispositivo
- ✅ **Sin Servidor**: No hay sincronización con servidores externos
- ✅ **Sin Rastreo**: No recopilamos datos personales
- ✅ **HTTPS**: Se recomienda acceder a través de conexión segura

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsivo y animaciones
- **JavaScript ES6+**: Lógica de la aplicación
- **IndexedDB**: Almacenamiento local de datos
- **Service Workers**: Soporte offline
- **Chart.js**: Visualización de gráficos
- **PWA APIs**: Instalabilidad y funcionalidades nativas

## 📱 Compatibilidad

| Navegador | Desktop | Mobile |
|-----------|---------|--------|
| Chrome    | ✅      | ✅     |
| Firefox   | ✅      | ✅     |
| Safari    | ✅      | ✅*    |
| Edge      | ✅      | ✅     |

*Safari tiene soporte limitado para PWA en iOS

## 🤝 Compartir con Amigos

1. **Copiar Enlace**: Tu app instalada es independiente
2. **Invitar a Instalar**: Comparte el link del repositorio o sitio web
3. **Cada Usuario su Datos**: Cada persona tiene su propia base de datos privada

## 📝 Notas de Versión

### v1.0.0 (Inicial)
- Dashboard con resumen de finanzas
- Registro de ingresos, gastos e inversiones
- Gráficos de distribución y evolución
- Exportación a CSV
- Soporte PWA completo
- Interfaz mobile-first

## 🐛 Reporte de Bugs

Si encuentras algún error, por favor abre un [issue en GitHub](https://github.com/tu-usuario/Finanzas-Personales/issues)

## 📄 Licencia

MIT License - Siéntete libre de usar y modificar esta app

## 👨‍💻 Contribuciones

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para preguntas o soporte, contacta a través de:
- GitHub Issues
- Email: tu-email@ejemplo.com

---

**Hecho con ❤️ para tu bienestar financiero**
