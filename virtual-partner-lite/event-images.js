/* 동화풍 이벤트 일러스트 25종 — img/events.webp(5열×5행)를 순수 CSS 배경 크롭. 순서 고정. */
const EVENT_IMG_KEYS=["date_amuse","date_food","date_home","date_movie","date_walk","gift_bear","gift_cake","gift_coffee","gift_flower","gift_letter","job_bar","job_cafe","job_rest","job_store","job_tutor","love_cheer_greet","love_cheer_sweet","love_commute_greet","love_commute_sweet","love_livein_greet","love_livein_sweet","love_longdist_greet","love_longdist_sweet","love_swoon_greet","love_swoon_sweet"],EVENT_POS={};
EVENT_IMG_KEYS.forEach((k,i)=>{EVENT_POS[k]=(i%5*25)+'% '+(i/5|0)*25+'%'});
