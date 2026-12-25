/* 선택 캐릭터 8인 — img/avatars.webp(4열×2행)를 순수 CSS 배경 크롭. 순서 고정. */
const AVATAR_KEYS=["g_pure","g_chic","m_warm","m_chic","g_cute","g_cozy","m_sporty","m_soft"],AVATAR_POS={},AVATAR_POS_FIT={};
AVATAR_KEYS.forEach((k,i)=>{const x=+(i%4*100/3).toFixed(2)+'%',r=i/4|0;AVATAR_POS[k]=x+' '+(r?85:5)+'%';AVATAR_POS_FIT[k]=x+' '+(r?100:0)+'%'});
