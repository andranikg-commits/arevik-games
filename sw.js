// Offline: the whole game (page, font, icon) and EVERY voice clip are stored on the iPad,
// so all games work without internet — including ones she has not opened yet.
// Built from sw.src.js by build.sh: AUDIO lists every clip with a content hash, so after a
// voice change only the changed clips are downloaded again.
const SHELL = 'arevik-shell-v19';
const AUDIO = 'arevik-audio';
const SHELL_FILES = ['./', 'apple-touch-icon.png', 'fonts/armenian.woff2', 'fonts/latin.woff2'];
const CLIPS = {"welcome":"d2894b8e","p_color":"93727239","p_animal":"03118e66","p_shape":"135e5901","p_letter":"5724b69d","p_count":"359e4158","p_memory":"3e818bde","p_pop":"3b36d54a","p_blocks":"5f9cf318","p_paint":"3f6d1cda","p_draw":"4263b6a1","p_doll":"74ff9bc4","ok1":"df11855f","ok2":"9842e4ca","ok3":"28ccdf67","ok4":"294ac30b","ok5":"b96f6e51","no1":"5736c27c","no2":"3f90d805","hint":"5cc294ca","star":"2e7b2a8d","levelup":"46827479","pop_done":"e8a0c344","row":"84df2e65","paint_done":"6f85769f","doll_done":"4cee84d5","c_red":"705955b3","c_blue":"2421b591","c_yellow":"d3ffc5ef","c_green":"17325198","c_orange":"47a098ff","c_purple":"9190dd8b","c_pink":"360f0134","c_black":"58cfa239","c_brown":"4964dc05","c_white":"b5fc4ca4","n1":"8f8fcfb3","n2":"46151504","n3":"374d22b4","n4":"909355af","n5":"59cc764e","n6":"8fa488ed","n7":"d7f9486d","n8":"eaaa1fa4","n9":"4705928b","n10":"5fcc3c8c","n11":"8e90c0ac","n12":"b9bdd720","n13":"cd249002","n14":"165ae38f","n15":"f8c2765d","n16":"402a33a1","n17":"b8b06df4","n18":"566794f7","n19":"ef276aa6","n20":"a99b4e0c","a_cat":"d6f1a56e","a_dog":"036231ff","a_cow":"770c1074","a_horse":"974e9a85","a_sheep":"2df4b165","a_pig":"412209f1","a_hen":"412af76a","a_rabbit":"63e75e57","a_bear":"ebd99860","a_lion":"0c9abbcf","a_elephant":"a88925f3","a_fish":"f0c1154e","a_bird":"fd35d679","a_monkey":"7d7c0843","a_frog":"886ba525","s_circle":"e7b6312b","s_square":"a059700e","s_triangle":"a27db1a3","s_star":"19a7a625","s_heart":"a7540dc3","s_rect":"37897f94","L1":"b8f77d54","L2":"28730109","L3":"3349444b","L4":"5afdf388","L5":"a012d218","L6":"ec44b84e","L7":"50e67f8f","L8":"e8977719","L9":"b2a77021","L10":"03e31e75","L11":"a96959c9","L12":"582b640f","L13":"ebecb538","L14":"41e66557","L15":"934ac41c","L16":"0a743b29","L17":"e68cc7a8","L18":"884b7704","L19":"c6823f99","L20":"98276e6d","L21":"3d46d99d","L22":"64d89920","L23":"1fcda96d","L24":"b860ed22","L25":"b04c09ba","L26":"b64e9794","L27":"7bd33cf0","L28":"3c7675d3","L29":"cdbb4e97","L30":"4bbb0a50","L31":"efc950d4","L32":"65f26f7c","L33":"dbc0d430","L34":"1fa608cd","L35":"786cc45f","L36":"05ddd2bd","L37":"d1888bee","L38":"cb932b6d","L39":"a779c2da","restart":"5dc55afc","total":"0ca7a3de","count_q":"40f97e21","p_pattern":"db9546ff","break":"b01e1106","break_end":"e000eaa8","W1":"6b20cfa3","fs1":"6be889cc","W2":"54532a56","fs2":"ebc89712","W3":"ba08aed1","fs3":"407f28f1","W4":"0bcff87d","fs4":"e14ddb91","W5":"5215ef82","fs5":"befc435b","W6":"a62746c3","fs6":"7ee7d9bd","W7":"e43deb1d","fs7":"32d05a94","W8":"8c0adb52","fs8":"5fe2c9fb","W9":"b1613de3","fs9":"2193bd95","W10":"679540ae","fs10":"5a7fc241","W11":"1738b098","fs11":"70b6c379","W12":"cdbeb32b","fs12":"e62539a5","W13":"5420027c","fs13":"10939226","W14":"3bcceca3","fs14":"368e926f","W15":"6ecacd60","fs15":"a8714715","W16":"4cd45308","fs16":"a377c64c","W17":"ddf32ad8","fs17":"b4962145","W18":"edf5cbf3","fs18":"474a9fac","W19":"e500d07e","fs19":"cd41f45f","W20":"6944cf6f","fs20":"118a591f","W21":"326d7511","fs21":"bbc438b2","W22":"76fd32c3","fs22":"c089fc5a","W23":"78d390f7","fs23":"4c4613af","W24":"e009de96","fs24":"2cc26ec3","W25":"3229c8e2","fs25":"704a9153","W26":"116b28cf","fs26":"ac82eb1a","W27":"1d9f5b66","fs27":"8215f71e","W28":"bf6e1ca8","fs28":"beb9a673","W29":"3e1d30cd","fs29":"28ce0942","W30":"0e600d1f","fs30":"21dd0b21","W31":"f39068ef","fs31":"4c756008","W32":"7db82c71","W33":"b1ef6e05","fs33":"f9d875bc","W34":"02cea404","fs34":"1bf6f64c","W35":"2ade6f5f","fs35":"fff61055","W36":"1016caf4","fs36":"c817b6d0","W37":"e735cf08","W38":"a1d7ff94","fs38":"67a70747","W39":"c77f6cfe","fs39":"21cdd90f","p_trace":"a2431bee","op_big":"ae25e8fb","op_small":"f15ae171","op_many":"dbdded38","op_few":"b603d106","op_biggest":"c83d6185","op_smallest":"d9b318a1","p_sort":"9c75e297","t_lip":"a43db808","t_shadow":"e3c40bf6","t_blush":"09dc7a63","t_cut":"b398fe4e","t_grow":"18d1a1e1","t_dye":"4442a4ea","t_dress":"fc6dad70","t_acc":"5c146023","t_wipe":"35dcf747","here":"d2e0bed8","home_back":"fbd1eabf","t_nails":"86d07de9","t_mascara":"4fa9240b","t_face":"aba64161","t_style":"7d8cc6df","t_wash":"f12e38b5","t_scene":"291dacee","t_photo":"1fc42288","t_pickdoll":"96e955c1","d_wow1":"995eca45","d_wow2":"cbc73eb0","d_wow3":"cc17ca02","d_clean":"bbd37387","k_pick":"576ea522","k_recipe":"177d5368","k_flour":"5734470d","k_egg":"d7e9a063","k_milk":"225f717f","k_sugar":"93e568d4","k_butter":"fad34b19","k_choc":"48389bf3","k_need_eggs":"2806e809","k_wrong":"331aaee8","k_enough":"c8dd6d3d","k_mix":"1ef77791","k_pour":"feaf0ca3","k_roll":"254fa043","k_cut":"ac859e7b","k_bake":"96da24a2","k_wait":"962c8388","k_ready":"c96568de","k_cream":"f50f4457","k_top":"a444039c","k_eat":"f955bf3b","k_yum":"df989678","k_again":"9f99dbe8","s_circle_k":"9a4e2c7f","k_hot":"8768f05b","pz_start":"2012d3cd","pz_sauce":"21af3278","pz_cheese":"c9c76590","pz_top":"f7265812","pz_order":"fafe50bb","pz_and":"ce1815b0","pz_need":"52286188","pz_cut":"d0cdc6d2","pz_eat":"c7f3c3bc","tp_pep":"2c9df970","tp_mush":"2449a089","tp_olive":"78515d3b","tp_pepper":"f9714872","tp_tom":"0c5c1a34","tp_basil":"83b309d8","tp_corn":"1355060a","ic_want":"153465d1","ic_scoop":"217aacc3","ic_serve":"91a7964b","ic_thanks":"dee20ffd","ic_wrong":"087ddd0b","ic_next":"390436e5","sm_start":"e4aa3f92","sm_order":"ffc6727c","sm_board":"50c890da","sm_cut":"bc7256bf","sm_blend":"b95ea2ef","sm_color":"cac7b54f","sm_pour":"88f62861","sm_deco":"79fe8727","fr_straw":"c64f1bee","fr_banana":"2bcab25f","fr_blue":"217e5f1f","fr_kiwi":"2c36b774","fr_orange":"0f5cae86","fr_melon":"d1f50aec","sw_start":"c4f9b1f8","sw_hide":"fa8bb8bb","sw_order":"6840725e","sw_wrong":"09637f2d","ing_bread":"a72cc2f5","ing_cheese":"f9b43cfe","ing_cucumber":"779ca4d3","ing_lettuce":"e1e03e80","snd_q":"b0cf84b2","snd_cat":"6fff0e86","snd_dog":"b0122278","snd_cow":"1e630728","snd_sheep":"ecf8eb2f","snd_hen":"96fe45b0","snd_frog":"96f33ced","snd_lion":"3d6bf8c8","snd_pig":"c2efa4bb","snd_horse":"c873bf6b","snd_bird":"f2ca3a34","add_q":"ecee4403","lc_q":"b76345a8","sh_obj":"880ed19a","mix_ry":"9866b546","mix_by":"b8877abe","mix_rb":"453eaaf8","mix_rw":"9f8555a4","pzl_pick":"e419c18b","pzl_start":"62ab9f01","pzl_done":"8d321f44","pzl_try":"61991dda","pz_remove":"abd9ddea","pz_toomany":"8c67ba44","arm_pick":"82571f3e","lv_knead":"6d9872a2","lv_roll":"5f0ee384","lv_tonir":"2f5bfc28","lv_take":"45a0457d","lv_more":"00a1173a","lv_wrap":"cddaf2fc","gt_need":"4dbf787f","gt_khoriz":"d6117980","gt_fold":"3d80b162","gt_stamp":"1d2dada5","gt_yolk":"0be74da6","gt_cut":"f1bf0949","gt_coin":"26927164","gt_nocoin":"8c5fdd6d","k_greens":"07e96abb","gd_start":"26c9a8d9","gd_plant":"c3564ed6","gd_water":"2cfe7c5e","gd_sun":"c0f804f0","gd_need":"9f1fb7e7","gd_grow":"3aef5f74","gd_bloom":"1584d5ba","gd_ripe":"cff10f16","gd_harvest":"9a99c06b","gd_bug":"fc73c47a","gd_overnight":"6aff4b82","gd_tomorrow":"47277537","pl_tulip":"0bb3a331","pl_sunflower":"cdcd4f31","pl_pumpkin":"42c3aba7","pl_carrot":"0da35cd6","g_colors":"4a3682f3","g_animals":"faf5702b","g_shapes":"2bb6a525","g_letters":"4b621dcb","g_count":"22eb7942","g_pattern":"edd086b1","g_firstsound":"d07cd7b7","g_trace":"a52d6529","g_opposites":"1a2ec940","g_sort":"237313bd","g_memory":"68048f2d","g_popit":"0a120107","g_blocks":"7f332062","g_puzzle":"9847c8f4","g_garden":"98347cbb","g_kitchen":"91d54a05","g_pizza":"d34ed793","g_icecream":"a68b6af0","g_smoothie":"8e49f042","g_sandwich":"e8b52eb7","g_armenian":"00dbc37a","g_paint":"ba798fc6","g_draw":"af7160fe","g_doll":"1f7e79b3","sec_learn":"c8d50860","sec_play":"c5c68de2","sec_kitchen":"702a6aff","sec_create":"fedf8427","g_pet":"83e006ab","pet_hi":"22fe294d","pet_hungry":"74d0c2b6","pet_dirty":"745e6210","pet_sleepy":"d9baf3c7","pet_bored":"28191d16","pet_yum":"b50d6bd6","pet_purr":"b0fe3560","pet_grow":"67f0976c","pet_soap":"41922ea8","pet_rinse":"d75b2b34","pet_clean":"3f545afd","pet_night":"73123c88","pet_morning":"b9ba7efc","pet_play":"168d4bc1","pet_full":"b1adeef6","pet_pantry":"71cbacc5","pet_happy":"5e6a7b26","meow":"81ab439b","pet_come":"7f58a952","g_toypuzzle":"8e5a2f01","tz_start":"e3950d61","tz_done":"202b1833","tz_t_farm":"77fca68f","tz_t_zoo":"69caec67","tz_t_sea":"791915b0","tz_t_fruit":"6953bb16","tz_t_cars":"736ff6cb","tz_t_toys":"83260d8e","tz_cow":"100e842c","tz_pig":"bafe2452","tz_sheep":"038c3662","tz_rooster":"ff2a7727","tz_horse":"d12d2e27","tz_goat":"459f3860","tz_duck":"54532a56","tz_rabbit":"2a118ce0","tz_elephant":"8eec0568","tz_giraffe":"60eb3953","tz_zebra":"087d22f3","tz_croc":"2c4e8975","tz_monkey":"b8363dbd","tz_camel":"02cea404","tz_kangaroo":"6e14b481","tz_hedgehog":"280ac546","tz_fish":"ddf32ad8","tz_octopus":"afb82adb","tz_turtle":"a9322d9f","tz_dolphin":"c056dc7e","tz_crab":"75861aea","tz_whale":"afa040cb","tz_shark":"6c3643ef","tz_shell":"0bbad095","tz_pear":"97a87791","tz_grapes":"69a422fc","tz_cherry":"a35d6ad9","tz_peach":"f164c644","tz_car":"7fab16a6","tz_bus":"262e8b02","tz_train":"5aa1e9c7","tz_heli":"5ebbdf73","tz_bike":"d30ad4fc","tz_boat":"29aeabc5","tz_fire":"f5b9268f","tz_teddy":"34922941","tz_ball":"32cd9178","tz_kite":"56f83980","tz_balloon":"21857430","tz_drum":"adcd1d9b","tz_yoyo":"f1b5d8e3","tz_trumpet":"d33b0ce0","tz_doll":"7b35588e"};
const clipUrl = k => new URL('audio/' + k + '.mp3?v=' + CLIPS[k], self.registration.scope).href;

let filling = null;
function fillAudio(){
  if (filling) return filling;
  filling = (async () => {
    const c = await caches.open(AUDIO);
    const want = new Set(Object.keys(CLIPS).map(clipUrl));
    const have = new Set();
    for (const r of await c.keys()){ if (want.has(r.url)) have.add(r.url); else await c.delete(r); }
    const missing = [...want].filter(u => !have.has(u));
    let i = 0;
    const worker = async () => { while (i < missing.length){ const u = missing[i++];
      for (let t = 0; t < 3; t++){ try{ const r = await fetch(u); if (r.ok){ await c.put(u, r); break; } }catch(e){} } } };
    await Promise.all([1,2,3,4,5,6].map(worker));
  })().finally(() => { filling = null; });
  return filling;
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== SHELL && k !== AUDIO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// the page asks for the full download once it is open (keeps install/activate quick)
self.addEventListener('message', e => { if (e.data === 'fill') e.waitUntil(fillAudio()); });

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate'){
    // newest page when online (gives up after 4 s), the stored one when offline
    e.respondWith((async () => {
      const c = await caches.open(SHELL);
      try{
        const r = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej('slow'), 4000))]);
        if (r.ok) c.put('./', r.clone());
        return r;
      }catch(err){ return (await c.match('./')) || Response.error(); }
    })());
    return;
  }
  if (url.pathname.includes('/audio/')){
    e.respondWith(caches.open(AUDIO).then(c => c.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && url.origin === location.origin){ const c = r.clone(); caches.open(SHELL).then(x => x.put(req, c)); }
    return r;
  })));
});
