import type { ExternalCheck, ExternalReceipt } from './export-profile';
import type { Change, DerivedProject } from './model';
export type Reply<T> = { ok: true; value: T } | { ok: false; code: string };
export type ProjectFile = { project: DerivedProject; png: Uint8Array; recovered: boolean };
export type LibraryItem = Pick<DerivedProject, 'id' | 'revision' | 'name'>;
export interface DerivedBridge {
  activate(
    id: string,
    revision: number,
    owner: string,
    base: string | null,
  ): Promise<Reply<string>>;
  stopRun(owner: string): Promise<Reply<boolean>>;
  externalCheck(
    id: string,
    revision: number,
  ): Promise<
    Reply<ExternalCheck & { confirmation: (ExternalReceipt & { confirmedAt: string }) | null }>
  >;
  exportGlb(id: string, revision: number, job: string): Promise<Reply<ExternalReceipt | null>>;
  cancelGlb(job: string): Promise<Reply<boolean>>;
  confirmGlb(
    id: string,
    revision: number,
  ): Promise<Reply<(ExternalReceipt & { confirmedAt: string }) | null>>;
  list(): Promise<Reply<LibraryItem[]>>;
  load(id: string): Promise<Reply<ProjectFile>>;
  create(
    name: string,
    source: { id: string; revision: number } | null,
    png: Uint8Array,
  ): Promise<Reply<DerivedProject>>;
  update(id: string, revision: number, change: Change): Promise<Reply<DerivedProject>>;
  save(id: string, revision: number): Promise<Reply<boolean>>;
  open(): Promise<Reply<ProjectFile | null>>;
}
