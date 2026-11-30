<div align="center">

# 🍅 Pomodoro Focus

### Gestor de enfoque Pomodoro con estadísticas de sesión

Temporizador de productividad hecho con **React Native + Expo**, con alertas de vibración y sonido y un panel de métricas de la sesión, construido sobre **Arquitectura Limpia**.

<br/>

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Clean Architecture](https://img.shields.io/badge/Clean-Architecture-FF6B6B?style=for-the-badge)

![Android](https://img.shields.io/badge/Android-compatible-3DDC84?style=flat-square&logo=android&logoColor=white)
![iOS](https://img.shields.io/badge/iOS-compatible-000000?style=flat-square&logo=apple&logoColor=white)
![Sin base de datos](https://img.shields.io/badge/Datos-en%20memoria-7B8CFF?style=flat-square)

<br/><br/>

<img src="docs/screenshots/enfoque.jpg" alt="Pomodoro Focus en modo Enfoque" width="85%"/>

</div>

---

## Contenido

- [Funcionalidades](#funcionalidades)
- [Capturas](#capturas)
- [Modos](#modos)
- [Instalación](#instalación)
- [Arquitectura](#arquitectura)
- [Máquina de estados](#máquina-de-estados)
- [Estructura de carpetas](#estructura-de-carpetas)
- [Tecnologías](#tecnologías)
- [Nota sobre expo-av](#nota-sobre-expo-av)
- [Autores](#autores)

---

## Funcionalidades

| Funcionalidad | Descripción |
|---|---|
| **Tres modos de tiempo** | Enfoque, Descanso corto y Descanso largo |
| **Controles completos** | Iniciar, pausar, reanudar y reiniciar |
| **Vibración nativa** | Patrones distintos para cada acción y al completar un intervalo (`expo-haptics`) |
| **Alerta sonora** | Campanita al terminar cada intervalo (`expo-audio`) |
| **Ciclos automáticos** | Sugiere un descanso largo cada 4 ciclos de enfoque |
| **Resumen de sesión** | Minutos enfocados, ciclos, descansos, interrupciones y tasa de finalización |
| **Interfaz animada** | Reloj circular con degradado y fondo que cambia de color según el modo |
| **Manejo de estados** | Pantalla de carga, estado vacío y errores traducidos a mensajes claros |

---

## Capturas

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/enfoque.jpg" alt="Modo Enfoque"/>
      <br/><b>Enfoque</b> · 25 min
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/descanso-corto.jpg" alt="Modo Descanso corto"/>
      <br/><b>Descanso corto</b> · 5 min
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/descanso-largo.jpg" alt="Modo Descanso largo"/>
      <br/><b>Descanso largo</b> · 15 min
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/resumen.jpg" alt="Resumen de la sesión"/>
      <br/><b>Resumen de la sesión</b>
    </td>
  </tr>
</table>

---

## Modos

| Modo | Duración | Color | Cuándo se sugiere |
|---|:-:|:-:|---|
| **Enfoque** | 25 min | ![#FF6B6B](https://img.shields.io/badge/-FF6B6B-FF6B6B?style=flat-square) | Después de cada descanso |
| **Descanso corto** | 5 min | ![#2FD8A0](https://img.shields.io/badge/-2FD8A0-2FD8A0?style=flat-square) | Después de los ciclos 1, 2 y 3 |
| **Descanso largo** | 15 min | ![#7B8CFF](https://img.shields.io/badge/-7B8CFF-7B8CFF?style=flat-square) | Después del ciclo 4 |

```
Enfoque → Corto → Enfoque → Corto → Enfoque → Corto → Enfoque → Largo   y se repite
   1                 2                 3                 4
```

---

## Instalación

**Requisitos:** [Node.js LTS](https://nodejs.org) y la app **Expo Go** en tu teléfono.

```bash
git clone https://github.com/imsayenx/pomodoro-focus.git
cd pomodoro-focus
npm install
npx expo start
```

Escanea el código QR:
- **Android:** desde la app Expo Go
- **iPhone:** con la cámara

> **Nota:** el teléfono y la computadora deben estar en la misma red WiFi. Si no conecta, usa `npx expo start --tunnel`.

---

## Arquitectura

El proyecto se divide en **cuatro capas**. Las dependencias siempre apuntan hacia el dominio, que no conoce React, React Native ni Expo.

```mermaid
flowchart TB
    subgraph P["Presentación"]
        S[PomodoroScreen] --> H[Custom hooks]
        C[Componentes animados] --> H
    end

    subgraph D["Dominio · TypeScript puro"]
        UC[Casos de uso]
        L[Máquina de estados y métricas]
        I[[Interfaces de repositorios]]
        UC --> L
        UC --> I
    end

    subgraph DA["Datos"]
        R[Repositorios Impl] --> M[Mappers]
        M --> DTO[DTOs]
        R --> DS[Data sources<br/>expo-haptics · expo-audio · memoria]
    end

    DI["di/container.ts"]

    H --> UC
    R -. implements .-> I
    DI -. ensambla .-> UC
    DI -. ensambla .-> R
```

### Principios aplicados

| Principio | Cómo se cumple |
|---|---|
| **Regla de dependencia** | `domain/` no importa ninguna librería externa |
| **Inversión de dependencias** | `FeedbackRepositoryImpl implements FeedbackRepository`, inyectado en los casos de uso |
| **Responsabilidad única** | Un caso de uso por acción: `StartTimer`, `PauseTimer`, `ResetTimer`, `ChangeMode`, `AdvanceToNextMode`… |
| **DTOs y mappers** | `SessionStatsDto` ⇄ `SessionStatsMapper` ⇄ `SessionStats`; eventos ⇄ `FeedbackMapper` ⇄ patrones de vibración y sonido |
| **Inyección de dependencias** | Todo se ensambla en `di/container.ts`, nunca dentro de las pantallas |
| **Presentación desacoplada** | La interfaz se suscribe al `TimerSnapshot` con `useSyncExternalStore` y no resta segundos por su cuenta |
| **Errores de dominio** | Las transiciones inválidas devuelven `Result<T>` con un `PomodoroError`, que se traduce a un mensaje en español |

---

## Máquina de estados

La lógica de transiciones vive íntegramente en `domain/logic/pomodoroStateMachine.ts`.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Running: iniciar
    Running --> Paused: pausar
    Paused --> Running: reanudar
    Running --> Completed: llega a 00:00
    Completed --> Running: siguiente modo
    Running --> Idle: reiniciar / cambiar modo
    Paused --> Idle: reiniciar / cambiar modo
    Completed --> Idle: reiniciar / cambiar modo
```

> **Nota:** el tiempo restante se calcula a partir de una marca `endsAt` y del reloj (`Clock`), no restando segundos. Así el temporizador no se desfasa aunque la app se trabe un momento.

---

## Estructura de carpetas

```
src/
├── domain/                    TypeScript puro
│   ├── entities/              PomodoroSession · TimerMode · TimerStatus · SessionStats · Feedback
│   ├── errors/                PomodoroError con códigos de dominio
│   ├── logic/                 Máquina de estados y cálculo de métricas
│   ├── repositories/          FeedbackRepository · SessionRepository · StatsRepository
│   ├── services/              Clock · TickScheduler
│   ├── shared/                Result<T>
│   └── usecases/              Un caso de uso por acción
│
├── data/
│   ├── datasources/           HapticsDataSource · AudioDataSource · InMemoryStatsDataSource
│   ├── dtos/                  SessionStatsDto · FeedbackPatternDto · FeedbackChannelsDto
│   ├── mappers/               SessionStatsMapper · FeedbackMapper
│   ├── repositories/          FeedbackRepositoryImpl · StatsRepositoryImpl · InMemorySessionRepository
│   └── services/              SystemClock · IntervalTickScheduler
│
├── presentation/
│   ├── components/            CircularTimer · ModeSelector · TimerControls · StatsModal · EmptyState…
│   ├── hooks/                 usePomodoroTimer · useSessionStats · useFeedbackSetup · useModeTransition
│   ├── mappers/               Textos de modos y traducción de errores
│   ├── screens/               PomodoroScreen
│   ├── theme/                 Paleta por modo, espaciados y radios
│   └── utils/                 Formato de reloj y minutos
│
└── di/                        container.ts · ContainerProvider
```

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| **Expo SDK 58** | Plataforma y ejecución en Expo Go |
| **React Native 0.88** | Interfaz nativa |
| **TypeScript (strict)** | Tipado estricto, sin `any` |
| **expo-haptics** | Vibración nativa |
| **expo-audio** | Alerta sonora |
| **react-native-svg** | Reloj circular con degradado |
| **Animated API** | Animaciones de progreso, pulso, selector y fondo |
| **@expo/vector-icons** | Íconos (Ionicons) |

---

## Nota sobre expo-av

El enunciado pide `expo-av`, pero ese paquete **fue retirado después del SDK 54** y la versión actual de Expo Go (SDK 58) ya no lo incluye. Por eso el adaptador de audio usa **`expo-audio`**, su reemplazo oficial.

Gracias a la arquitectura limpia, el cambio **solo afectó a `data/datasources/AudioDataSource.ts`**. El dominio y la interfaz `FeedbackRepository` siguen exactamente igual.

---

## Autores

<div align="center">

| Génesis Dayana Paz García | Joyce Aileen Hurtado Torres | Steven Antonio Escorcia Galiz |
|:-:|:-:|:-:|

Ingeniería en Sistemas · Universidad Central de Nicaragua (UCN)

[![GitHub](https://img.shields.io/badge/GitHub-imsayenx-181717?style=for-the-badge&logo=github)](https://github.com/imsayenx)

<br/>

*Proyecto 3 · Desarrollo Móvil con React Native + Expo*

</div>
