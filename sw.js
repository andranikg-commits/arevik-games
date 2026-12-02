// Offline: the whole game (page, font, icon) and EVERY voice clip are stored on the iPad,
// so all games work without internet — including ones she has not opened yet.
// Built from sw.src.js by build.sh: AUDIO lists every clip with a content hash, so after a
// voice change only the changed clips are downloaded again.
const SHELL = 'arevik-shell-v20-915b73';
const AUDIO = 'arevik-audio';
const SHELL_FILES = ['./', 'apple-touch-icon.png', 'fonts/armenian.woff2', 'fonts/latin.woff2', ...["pet/bed.webp", "pet/blink.webp", "pet/bowl.webp", "pet/eat.webp", "pet/groom.webp", "pet/meow.webp", "pet/play.webp", "pet/room.jpg", "pet/sit.webp", "pet/sleep.webp", "pet/walk1.webp", "pet/walk2.webp", "pet/yarn.webp"]];   // pictures for Pisik and the doll
const CLIPS = {"welcome":"d422c1de","p_color":"7d8112fe","p_animal":"19422b4b","p_shape":"7848dd87","p_letter":"8d80c649","p_count":"c9a81d4c","p_memory":"6c7bcd53","p_pop":"705955bd","p_blocks":"c2f714c4","p_paint":"e5b65dbb","p_draw":"81146a11","p_doll":"80dfe9eb","ok1":"61d24e83","ok2":"aa4ccc48","ok3":"15f05ae2","ok4":"3ffe4f05","ok5":"12e65a57","no1":"1dec3ffb","no2":"dc8b2916","hint":"c6f58223","star":"58468ddf","levelup":"c62a3254","pop_done":"028cfa8e","row":"a20e7107","paint_done":"65375a3b","doll_done":"9e22bbc8","c_red":"e0eab902","c_blue":"51b38bc8","c_yellow":"c8ad1f5e","c_green":"bea31fa8","c_orange":"c882e080","c_purple":"834e85b5","c_pink":"7165341e","c_black":"8ead03a4","c_brown":"2ae64bc7","c_white":"7256951c","n1":"cf545a7c","n2":"14ed607c","n3":"78909c92","n4":"f3edb272","n5":"81ebe1b4","n6":"9e607468","n7":"feba063e","n8":"37981825","n9":"3c5ea96a","n10":"ef6f4780","n11":"e07b63c3","n12":"6faa03bd","n13":"7cc0bf5d","n14":"cd1bff8a","n15":"f2dd1db1","n16":"1ea24a0e","n17":"dc2562ba","n18":"172c8920","n19":"e6dbb907","n20":"91c4642a","a_cat":"80d1445d","a_dog":"64c613c0","a_cow":"36f0d93b","a_horse":"38df1b25","a_sheep":"94783c9e","a_pig":"828c7f27","a_hen":"f023708a","a_rabbit":"dca90d8a","a_bear":"f6ca5daa","a_lion":"cdecad5c","a_elephant":"9ca95554","a_fish":"6446e597","a_bird":"316ad896","a_monkey":"9d745f58","a_frog":"b6ad334d","s_circle":"3b54aea6","s_square":"6b9d6880","s_triangle":"5b5346cb","s_star":"7936960e","s_heart":"10fe2957","s_rect":"60683812","L1":"9e1e234e","L2":"0f4de37b","L3":"72aa94d7","L4":"1b43e6e9","L5":"d7adf0a5","L6":"507997c8","L7":"b0658583","L8":"df95e60d","L9":"f8756afe","L10":"79538472","L11":"ce81e7d3","L12":"0eeba78a","L13":"c8f49378","L14":"81d1b609","L15":"038f7bfa","L16":"ce02ffff","L17":"f5feeb56","L18":"509c0635","L19":"45fd8158","L20":"00ec60c2","L21":"fb0fe9a9","L22":"a4b64022","L23":"85e6d913","L24":"cb1e4982","L25":"06753704","L26":"caf84e12","L27":"e293ee44","L28":"52ea12c0","L29":"5c809eb1","L30":"1b05b014","L31":"0c939bcf","L32":"eec59207","L33":"eefbf38b","L34":"4e2fb554","L35":"aa274267","L36":"7a724543","L37":"c28aed4b","L38":"11c62e02","L39":"fd2e7294","restart":"0872a130","total":"d837825a","count_q":"a1c56351","p_pattern":"b16d6652","break":"9ffc3e4b","break_end":"51455a19","W1":"d5a36066","fs1":"b46da26e","W2":"585c98e2","fs2":"8d3d37b4","W3":"08026d7a","fs3":"cc78612d","W4":"00deb5bf","fs4":"09c08183","W5":"78cfa5b8","fs5":"a2708a9d","W6":"1717c91c","fs6":"f8bc6a10","W7":"8ab073f2","fs7":"247d8f6e","W8":"0336e540","fs8":"95e807c2","W9":"5739ea4e","fs9":"952872fd","W10":"e0d98106","fs10":"94a62a7a","W11":"7ae436d9","fs11":"8fb023bf","W12":"0f1b1dca","fs12":"4058cf09","W13":"89e15080","fs13":"b0b7affa","W14":"888ecbfc","fs14":"58d36635","W15":"67a33d3d","fs15":"52eb5699","W16":"8ec032fa","fs16":"e5beaca5","W17":"b9e103a9","fs17":"6d640f99","W18":"ea05183e","fs18":"8b73ed79","W19":"69af1a11","fs19":"567c95d9","W20":"138f24a2","fs20":"ad995919","W21":"523b0f7d","fs21":"d60098c8","W22":"3e4b5839","fs22":"611cdf2a","W23":"8230d6d9","fs23":"f90f38b7","W24":"9c9b49fc","fs24":"4db97a47","W25":"e99df55a","fs25":"c573acbb","W26":"4d81917f","fs26":"5deea0a1","W27":"9bbf1ccb","fs27":"0b924139","W28":"c6b20f0a","fs28":"369c0155","W29":"fb88edc1","fs29":"db52d7cd","W30":"b14001f8","fs30":"1e185161","W31":"a960c108","fs31":"dc8d5da2","W32":"a06fd9ff","W33":"e5135f6a","fs33":"da900a19","W34":"0900ce3d","fs34":"abfeec81","W35":"782db202","fs35":"d67bcc02","W36":"2aa746fe","fs36":"070e8291","W37":"a7c63ccd","W38":"6656b571","fs38":"ae34e2f8","W39":"cd8bef89","fs39":"f8362e0c","p_trace":"3cbb20a8","op_big":"5cc29c7a","op_small":"4e94520c","op_many":"8ea221f1","op_few":"00725da8","op_biggest":"881745af","op_smallest":"44e30918","p_sort":"02b476aa","t_lip":"de22e4c6","t_shadow":"8d773a4d","t_blush":"3648d5e3","t_cut":"4fd85626","t_grow":"575a5f5e","t_dye":"8956d8e6","t_dress":"02496761","t_acc":"526c4962","t_wipe":"4ab06e4c","here":"093e75b8","home_back":"06bcb0f9","t_nails":"42c918fd","t_mascara":"fb8bea4d","t_face":"5db491cb","t_style":"fc4582fb","t_wash":"6f48b331","t_scene":"6c62c72b","t_photo":"400ce620","t_pickdoll":"2a61e85e","d_wow1":"32d1b57e","d_wow2":"f74ff2f1","d_wow3":"e1a39e4f","d_clean":"bb63b4d8","k_pick":"1977f6a4","k_recipe":"df2600df","k_flour":"8199bf24","k_egg":"71454dda","k_milk":"647d9e13","k_sugar":"88ac0d0f","k_butter":"bb917db5","k_choc":"d5279a71","k_need_eggs":"ef78b990","k_wrong":"56d1aca7","k_enough":"161c520f","k_mix":"75f867e6","k_pour":"d09a8a06","k_roll":"8b36d55d","k_cut":"106a0279","k_bake":"bcd44307","k_wait":"6b3c7a85","k_ready":"299b7ddb","k_cream":"cde9d902","k_top":"24af8894","k_eat":"cf538fdb","k_yum":"77203db9","k_again":"5091635d","s_circle_k":"13e56f3a","k_hot":"a4a715b4","pz_start":"e9a2e71e","pz_sauce":"658bd565","pz_cheese":"881661a0","pz_top":"2f48acca","pz_order":"be45f783","pz_and":"53dbf93f","pz_need":"45a066f8","pz_cut":"8ffc78e7","pz_eat":"468cec48","tp_pep":"56db8a42","tp_mush":"f37cbd82","tp_olive":"541c1c3a","tp_pepper":"ff24663c","tp_tom":"a2f0c89c","tp_basil":"7e39fb00","tp_corn":"db6152c8","ic_want":"aadde742","ic_scoop":"5566a6b7","ic_serve":"b405a142","ic_thanks":"622394c4","ic_wrong":"51e23b0f","ic_next":"74a45987","sm_start":"c7b1a21c","sm_order":"5e515c75","sm_board":"f03324b7","sm_cut":"da033cf7","sm_blend":"765ee145","sm_color":"2b5a73c9","sm_pour":"fc2cced2","sm_deco":"8550648e","fr_straw":"0ee7a0fd","fr_banana":"66ac4b99","fr_blue":"e4efb58b","fr_kiwi":"317855e0","fr_orange":"dfc5f4b3","fr_melon":"4efee643","sw_start":"937e4b50","sw_hide":"b7397449","sw_order":"010dca08","sw_wrong":"bd9c885a","ing_bread":"dc12a598","ing_cheese":"d19a7a67","ing_cucumber":"c18a770f","ing_lettuce":"a40bb717","snd_q":"6800129e","snd_cat":"49791d33","snd_dog":"17d46abb","snd_cow":"07726864","snd_sheep":"c1fc202f","snd_hen":"b046a764","snd_frog":"e555285c","snd_lion":"067f99af","snd_pig":"9188c1be","snd_horse":"3b4b9ff9","snd_bird":"e12943fb","add_q":"26cf79f1","lc_q":"177f53bd","sh_obj":"733a1432","mix_ry":"dee290b6","mix_by":"c6347d14","mix_rb":"82dac315","mix_rw":"04391ae6","pzl_pick":"7214718e","pzl_start":"5487daf8","pzl_done":"8c186ab8","pzl_try":"41d38925","pz_remove":"adf07105","pz_toomany":"a86c08fe","arm_pick":"71877c3a","lv_knead":"e6fd2313","lv_roll":"5403564c","lv_tonir":"db52525a","lv_take":"f2f77a5c","lv_more":"269be1a4","lv_wrap":"a9e57a0d","gt_need":"48ac2a90","gt_khoriz":"3bc08d2b","gt_fold":"07b2a3a1","gt_stamp":"aa0ade5b","gt_yolk":"273658db","gt_cut":"9f6d9b85","gt_coin":"fcf7a52b","gt_nocoin":"bb0f5e6a","k_greens":"206118de","gd_start":"99a7c7ba","gd_plant":"0f2e4131","gd_water":"26f7d079","gd_sun":"959a08d0","gd_need":"a54909e0","gd_grow":"edadeb58","gd_bloom":"3af37b6f","gd_ripe":"14c0adbf","gd_harvest":"bb4f8a36","gd_bug":"117989fa","gd_overnight":"89f6df40","gd_tomorrow":"9552f737","pl_tulip":"4cf7897a","pl_sunflower":"ab808824","pl_pumpkin":"23097da1","pl_carrot":"083a07e4","g_colors":"7026d75b","g_animals":"77b4e96f","g_shapes":"63debd2f","g_letters":"e8536840","g_count":"b54cec2b","g_pattern":"3f350139","g_firstsound":"1090b05b","g_trace":"78bd4534","g_opposites":"f9fc5285","g_sort":"608a8c36","g_memory":"8ec8e719","g_popit":"6e8f349a","g_blocks":"dac92ffa","g_puzzle":"e1acf20a","g_garden":"293df956","g_kitchen":"dfb8392d","g_pizza":"d6332139","g_icecream":"e45451c2","g_smoothie":"850f1541","g_sandwich":"162615ab","g_armenian":"b468aa85","g_paint":"8191d9d9","g_draw":"330fc93b","g_doll":"aaabddea","sec_learn":"63f0729d","sec_play":"7408731f","sec_kitchen":"bf7c9323","sec_create":"c02be576","g_pet":"f9e79989","pet_hi":"f0b5a0a3","pet_hungry":"58830383","pet_dirty":"2d6253a6","pet_sleepy":"34a642b3","pet_bored":"b0ceebd1","pet_yum":"51cb40f9","pet_purr":"9867d034","pet_grow":"a39278d3","pet_soap":"146ab2bc","pet_rinse":"604f0599","pet_clean":"6a67eb1f","pet_night":"8cc85f7e","pet_morning":"b94b00f9","pet_play":"2cc3281c","pet_full":"ceeb22bc","pet_pantry":"4778d830","pet_happy":"954193c0","meow":"43dec1e3","pet_come":"4055b387","g_toypuzzle":"c5a900fa","tz_start":"6b0e6c06","tz_done":"b299f3bf","tz_t_farm":"82b0c3fd","tz_t_zoo":"04edcec0","tz_t_sea":"d6487e12","tz_t_fruit":"4f581ef1","tz_t_cars":"3eb6d871","tz_t_toys":"3d914b03","tz_cow":"569bdad0","tz_pig":"997a7f03","tz_sheep":"392fd150","tz_rooster":"d6ec5068","tz_horse":"3a84206a","tz_goat":"e1a706d4","tz_duck":"f0efef9b","tz_rabbit":"25df3200","tz_elephant":"f2e81909","tz_giraffe":"4ab7771e","tz_zebra":"41b7aacb","tz_croc":"b24af5b2","tz_monkey":"15564b66","tz_camel":"3c65c433","tz_kangaroo":"a38e3f64","tz_hedgehog":"017cb737","tz_fish":"cbaabef6","tz_octopus":"a3e10739","tz_turtle":"cdaf88cd","tz_dolphin":"efedce04","tz_crab":"47250dbe","tz_whale":"be361702","tz_shark":"6d3c4a56","tz_shell":"acd4faeb","tz_pear":"d8a4cab7","tz_grapes":"2aa8179d","tz_cherry":"b3c1500b","tz_peach":"c708e158","tz_car":"b0d350f8","tz_bus":"d849ff83","tz_train":"237b789d","tz_heli":"143e62f5","tz_bike":"8e86c2c9","tz_boat":"071debe5","tz_fire":"6b40f410","tz_teddy":"74d50e50","tz_ball":"a2070a13","tz_kite":"a30c21be","tz_balloon":"abfee47f","tz_drum":"ece74541","tz_yoyo":"4ff9810c","tz_trumpet":"03d95083","tz_doll":"2f2bcc01"};
const clipUrl = k => new URL('audio/' + k + '.m4a?v=' + CLIPS[k], self.registration.scope).href;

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
