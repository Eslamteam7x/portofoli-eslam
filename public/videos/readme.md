# Videos

Place video files here. They are served statically at `/videos/<filename>`.

## Usage in components

### Native HTML5 video
```tsx
<video
  src="/videos/demo.mp4"
  autoPlay
  muted
  loop
  playsInline
  className="w-full rounded-lg"
/>
```

### As a background video (hero section)
```tsx
<video
  src="/videos/background.mp4"
  autoPlay
  muted
  loop
  playsInline
  className="absolute inset-0 w-full h-full object-cover opacity-20"
/>
```

## Recommended files to add
- `demo.mp4`          — Project demo / screen recording
- `background.mp4`    — Optional ambient hero background loop
- `intro.webm`        — WebM format for better browser compression

## Format tips
| Format | Use case                        |
|--------|---------------------------------|
| `.mp4` | Universal support (H.264)       |
| `.webm`| Smaller file size (VP9/AV1)     |
| `.ogg` | Fallback for older browsers     |

## Optimization tips
- Keep background loops under **5 MB**
- Use **H.264 + AAC** for mp4 (widest compatibility)
- Always add `muted` + `playsInline` for autoplay to work on mobile
- Consider lazy-loading with `preload="none"` for non-critical videos
