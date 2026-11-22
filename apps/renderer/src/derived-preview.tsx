import { useEffect, useRef, useState } from 'react';
import { ShellSurface, type ShellStyle } from './shell-surface';
interface PreviewProps extends ShellStyle {
  image: Blob;
  width: number;
  height: number;
  label: string;
}
export function DerivedPreview(props: PreviewProps) {
  const ref = useRef<HTMLCanvasElement>(null),
    surface = useRef<ShellSurface | null>(null),
    current = useRef(props);
  current.current = props;
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const canvas = ref.current!;
    let alive = true,
      instance: ShellSurface | undefined;
    async function load() {
      instance = new ShellSurface(canvas);
      await instance.load(props.image, props.width, props.height);
      if (alive) {
        surface.current = instance;
        instance.draw(current.current);
        setFailed(false);
      }
    }
    void load().catch(() => {
      if (alive) setFailed(true);
    });
    return () => {
      alive = false;
      surface.current = null;
      instance?.dispose();
      queueMicrotask(() => {
        if (!canvas.isConnected)
          canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
      });
    };
  }, [props.image, props.width, props.height]);
  useEffect(() => {
    try {
      surface.current?.draw(props);
    } catch {
      setFailed(true);
    }
  }, [props.angle, props.volume, props.appearance, props.rig, props.pose]);
  return (
    <figure>
      <canvas ref={ref} width={400} height={400} aria-label={props.label} />
      <figcaption>{props.label}</figcaption>
      {failed && <p role="alert">3D 미리보기를 표시할 수 없습니다.</p>}
    </figure>
  );
}
