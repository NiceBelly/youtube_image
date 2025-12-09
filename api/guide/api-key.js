const fs = require('fs').promises;
const path = require('path');

// GitHub API瑜??ъ슜?섏뿬 ?뚯씪 ?낅뜲?댄듃
async function updateGitHubFile(filePath, content, message) {
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  const REPO_OWNER = 'YOUR-GITHUB-USERNAME';
  const REPO_NAME = 'YOUR-REPO-NAME';
  
  if (!GITHUB_TOKEN) {
    throw new Error('GITHUB_TOKEN???ㅼ젙?섏? ?딆븯?듬땲??');
  }

  try {
    // 1. ?꾩옱 ?뚯씪 ?뺣낫 媛?몄삤湲?(SHA ?꾩슂)
    const getFileUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${filePath}`;
    const getFileResponse = await fetch(getFileUrl, {
      headers: {
        'Authorization': `token ${GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    });

    let sha = null;
    if (getFileResponse.ok) {
      const fileData = await getFileResponse.json();
      sha = fileData.sha;
    }

    // 2. ?뚯씪 ?낅뜲?댄듃
    const updateFileUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${filePath}`;
    const updateFileResponse = await fetch(updateFileUrl, {
      method: 'PUT',
      headers: {
        'Authorization': `token ${GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: message,
        content: Buffer.from(content).toString('base64'),
        sha: sha,
        branch: 'main'
      })
    });

    if (!updateFileResponse.ok) {
      const errorData = await updateFileResponse.json();
      throw new Error(`GitHub API ?ㅻ쪟: ${errorData.message}`);
    }

    const result = await updateFileResponse.json();
    return result;
  } catch (error) {
    console.error('GitHub ?뚯씪 ?낅뜲?댄듃 ?ㅻ쪟:', error);
    throw error;
  }
}

module.exports = async (req, res) => {
  // CORS ?ㅻ뜑 ?ㅼ젙
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    // ?꾨줈?뺤뀡?먯꽌??GET ?붿껌 鍮꾪솢?깊솕 (GitHub API ?ъ슜)
    console.log('?좑툘 GET ?붿껌? ?꾨줈?뺤뀡?먯꽌 吏?먮릺吏 ?딆뒿?덈떎. 濡쒖뺄?ㅽ넗由ъ?瑜??ъ슜?섏꽭??');
    res.status(200).json({ 
      content: '', 
      message: '?꾨줈?뺤뀡 ?섍꼍?먯꽌??濡쒖뺄?ㅽ넗由ъ?瑜??ъ슜?⑸땲??' 
    });
  } else if (req.method === 'POST') {
    try {
      const { content } = req.body;
      console.log('?봽 API ??媛?대뱶 ????붿껌 諛쏆쓬');
      console.log('?벀 ?댁슜 湲몄씠:', content ? content.length : 0);
      
      if (!content) {
        console.error('???댁슜???놁쓬');
        return res.status(400).json({ error: '?댁슜???쒓났?섏? ?딆븯?듬땲??' });
      }

      // ?꾨줈?뺤뀡 ?섍꼍 媛먯?
      const isProduction = process.env.VERCEL || !process.env.GITHUB_TOKEN;
      console.log('?뙇 ?섍꼍:', isProduction ? '?꾨줈?뺤뀡(Vercel)' : '濡쒖뺄');

      // GitHub API濡?吏곸젒 ?뚯씪 ?낅뜲?댄듃
      const componentFilePath = 'components/ApiKeyGuide.tsx';
      
      // GitHub API?먯꽌 ?꾩옱 ?뚯씪 ?댁슜 媛?몄삤湲?
      let componentContent = '';
      try {
        const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
        const REPO_OWNER = 'YOUR-GITHUB-USERNAME';
        const REPO_NAME = 'youtube-image';
        
        if (!GITHUB_TOKEN) {
          throw new Error('GITHUB_TOKEN???ㅼ젙?섏? ?딆븯?듬땲??');
        }

        const getFileUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${componentFilePath}`;
        const getFileResponse = await fetch(getFileUrl, {
          headers: {
            'Authorization': `token ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json'
          }
        });

        if (!getFileResponse.ok) {
          throw new Error('GitHub?먯꽌 ?뚯씪??媛?몄삱 ???놁뒿?덈떎.');
        }

        const fileData = await getFileResponse.json();
        componentContent = Buffer.from(fileData.content, 'base64').toString('utf-8');
        console.log('??GitHub?먯꽌 ?꾩옱 ?뚯씪 媛?몄샂');
      } catch (err) {
        console.error('??GitHub ?뚯씪 ?쎄린 ?ㅽ뙣:', err.message);
        return res.status(500).json({ error: 'GitHub?먯꽌 ?뚯씪??媛?몄삱 ???놁뒿?덈떎: ' + err.message });
      }
      
      // JSX return 臾??덉쓽 ?댁슜???덈줈??content濡?援먯껜
      const returnPattern = /(return\s*\(\s*[\s\S]*?<div className="min-h-screen bg-gray-50">\s*)([\s\S]*?)(\s*<\/div>\s*\)\s*;\s*}\s*;\s*export default ApiKeyGuide;)/;
      
      let updatedComponent;
      if (componentContent.match(returnPattern)) {
        updatedComponent = componentContent.replace(
          returnPattern,
          `$1${content}$3`
        );
      } else {
        // ?⑦꽩??留욎? ?딆쑝硫??꾩껜 而댄룷?뚰듃 ?댁슜???덈줈 ?앹꽦
        updatedComponent = `import React from 'react';
import DisplayAd from './DisplayAd';

interface ApiKeyGuideProps {
    onBack?: () => void;
}

const ApiKeyGuide: React.FC<ApiKeyGuideProps> = ({ onBack }) => {
    return (
        <div className="min-h-screen bg-gray-50">
            ${content}
        </div>
    );
};

export default ApiKeyGuide;`;
      }
      
      // GitHub API瑜??듯빐 ?뚯씪 而ㅻ컠
      try {
        const commitMessage = `Update: API ??諛쒓툒 媛?대뱶 ?먮룞 ?낅뜲?댄듃 (Admin ?섏씠吏)`;
        await updateGitHubFile(componentFilePath, updatedComponent, commitMessage);
        
        console.log('??GitHub???먮룞 而ㅻ컠 ?꾨즺!');
        
        res.status(200).json({ 
          success: true, 
          message: '??API ??諛쒓툒 媛?대뱶媛 GitHub???먮룞?쇰줈 而ㅻ컠?섏뿀?듬땲??\n\n?? Vercel???먮룞?쇰줈 ?щ같?щ? ?쒖옉?⑸땲?? (1-2遺??뚯슂)\n?섏씠吏瑜??덈줈怨좎묠?섎㈃ 蹂寃쎌궗??쓣 ?뺤씤?????덉뒿?덈떎.' 
        });
      } catch (githubError) {
        console.error('??GitHub 而ㅻ컠 ?ㅽ뙣:', githubError.message);
        
        res.status(500).json({ 
          error: 'GitHub 而ㅻ컠???ㅽ뙣?덉뒿?덈떎: ' + githubError.message,
          details: 'GITHUB_TOKEN???щ컮瑜닿쾶 ?ㅼ젙?섏뿀?붿? ?뺤씤?섏꽭??'
        });
      }
    } catch (error) {
      console.error('??API guide ????ㅻ쪟:', error);
      res.status(500).json({ error: '?뚯씪????ν븷 ???놁뒿?덈떎: ' + error.message });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
};

