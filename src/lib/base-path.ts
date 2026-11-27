/**
 * 사이트가 도메인 최상위가 아닌 하위 경로(예: /portpolio)에 배포될 때 붙는 경로.
 * 배포 워크플로가 NEXT_PUBLIC_BASE_PATH 로 넣어 주고, 로컬에서는 빈 값입니다.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** public/ 안의 파일 경로에 배포 경로를 붙입니다. <img>, <a> 처럼 Next 가 처리하지 않는 곳에 씁니다. */
export const asset = (path: string) => `${BASE_PATH}${path}`;
