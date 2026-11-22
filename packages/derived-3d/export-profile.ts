import { readiness } from './runtime';
import type { DerivedProject } from './model';

export const externalProfile = 'Blender 4.5.3 · GLB 2.0';
export const usageNotice =
  'Original artwork rights apply. Local creation and testing. No redistribution rights are granted by this export.';
export function checkExternal(project: DerivedProject) {
  const { blocks, warnings } = readiness(project);
  if (project.applied?.clipped) warnings.push('원화 경계에서 잘린 부분은 그대로 저장됩니다.');
  if (project.appearance?.saturation !== undefined && project.appearance.saturation !== 1)
    warnings.push('정면 채도 보정은 원화의 채도로 저장됩니다.');
  if (
    project.appearance?.head?.material === 'projection' ||
    project.appearance?.body?.material === 'projection'
  )
    warnings.push(
      '측후면 투영은 영역별 텍스처 재질로 변환됩니다. 반투명 경계와 조명은 Blender에서 확인하세요.',
    );
  if (
    project.expressions.state === 'prepared' &&
    project.expressions.presets.some((p) => Object.values(p.values).some((v) => v.locked))
  )
    warnings.push(
      '표정의 잠금과 장치 우선순위는 앱 실행 설정입니다. GLB에는 저장한 자세와 전환 시간이 들어갑니다.',
    );
  return {
    projectId: project.id,
    revision: project.revision,
    profile: externalProfile,
    blocks,
    warnings,
  };
}
export type ExternalCheck = ReturnType<typeof checkExternal>;
export interface ExternalReceipt {
  projectId: string;
  revision: number;
  sha256: string;
  bytes: number;
  profile: string;
}
