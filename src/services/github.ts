import axios from 'axios';

/**
 * GitHub URL에서 파일 내용을 가져오는 함수
 * @param url - GitHub 레포지토리 URL 또는 raw 파일 URL
 * @returns 파일 내용
 */
export async function fetchGitHubContent(url: string): Promise<string> {
  let apiUrl = url;
  
  // GitHub UI URL을 raw URL로 변환
  if (url.includes('github.com') && !url.includes('raw.githubusercontent.com')) {
    apiUrl = convertToRawUrl(url);
  }
  
  try {
    const response = await axios.get(apiUrl);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`GitHub 파일을 가져올 수 없습니다: ${error.message}`);
    }
    throw new Error('알 수 없는 오류가 발생했습니다');
  }
}

/**
 * GitHub UI URL을 raw URL로 변환
 * 예: github.com/user/repo/blob/branch/file → raw.githubusercontent.com/user/repo/branch/file
 * @param url - GitHub UI URL
 * @returns raw 파일 URL
 */
function convertToRawUrl(url: string): string {
  return url
    .replace('github.com', 'raw.githubusercontent.com')
    .replace('/blob/', '/');
}

