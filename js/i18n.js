/* ==================================================================
   Multiidioma, por PAIS DE CONEXION.

   Que idioma se muestra, en este orden:
     1. ?lang=xx en la URL          (para compartir un link ya traducido)
     2. EL PAIS DE SU IP            (de donde se conecta de verdad)
     3. la zona horaria del equipo  (pintado instantaneo y respaldo)
     4. el idioma del navegador
     5. ingles

   NO GUARDA NADA. El selector del header cambia el idioma solo para ese
   momento: al recargar, se vuelve a detectar de cero. Asi el idioma
   siempre refleja de donde se esta conectando el visitante, y probar con
   una VPN no arrastra el resultado de la prueba anterior.

   El contenido NO se muestra hasta que esten resueltos el pais (idioma y
   moneda) y las fuentes: eso lo sostiene la compuerta "booting" que arma
   index.html. Recien despues se muestra y se anima todo. Sin eso se ve el
   idioma por defecto y el cambio de tipografia en la cara.
   Techo de espera: 1,2 s; pasado eso se muestra con lo que haya.

   Si el servicio de IP falla, tarda o lo bloquea un adblocker, se muestra
   con lo que decidio la zona horaria del equipo.

   Para AGREGAR un idioma: sumar su bloque a DICT, su codigo a LANGS y
   sus paises a COUNTRY (y sus zonas a ZONES, opcional).
   Para SACAR uno: borrarlo de LANGS.
   ================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     LOS VALORES EDITABLES salen de config_editor.js, el unico archivo
     que toca la herramienta de EDIT/: los dos precios, la duracion, el
     color y la frase (con una entrada por idioma). El telefono no: es
     fijo y esta en el href de los botones, en index.html.

     EMERGENCIA es el respaldo, y se usa SOLO si ese archivo no cargo o
     quedo mal escrito. No hay que mantenerlo al dia: existe para que
     el sitio no aparezca vacio, no para ser la verdad.
     ------------------------------------------------------------------ */
  var CONF = window.MLPC || {};
  var EMERGENCIA = {
    precioAR:  '89999',
    precioUSD: '89.99',
    duracion:  '30',
    frase:     'Solución garantizada'
  };

  /* minutos de la sesion, solo digitos */
  var DURACION = String(CONF.duracion || EMERGENCIA.duracion).replace(/\D/g, '') ||
                 EMERGENCIA.duracion;

  /* ------------------------------------------------------------------
     LOS AÑOS DE OFICIO SE CUENTAN SOLOS: el diccionario escribe {anios}
     y aca se reemplaza por el año actual menos el primero. Asi el 1 de
     enero el numero sube sin que nadie toque el sitio.

     El techo y el piso son por las fechas mal puestas: una PC con la
     pila del reloj agotada arranca en 1970 o en 2010, y justo esa es la
     computadora que entra a esta pagina. Antes que "mas de -41 años",
     el numero de cuando se escribio esto.
     ------------------------------------------------------------------ */
  var DESDE = 2011;
  var ANIOS = String(Math.min(Math.max(new Date().getFullYear() - DESDE, 15), 40));

  function conAnios(txt) {
    return txt.indexOf('{anios}') < 0 ? txt : txt.split('{anios}').join(ANIOS);
  }

  /* ------------------------------------------------------------------
     EL NUMERO DE WHATSAPP NO SE TOCA DESDE ACA: vive escrito en el href
     de cada boton, en index.html. Asi los botones andan aunque este
     archivo no llegue a cargar, que es lo unico de la pagina que tiene
     que funcionar si o si.

     Lo unico que se cambia es el mensaje que se autocompleta, que si
     depende del idioma. La base del link se lee del propio href, asi el
     numero queda en UN solo lugar y este archivo no lo conoce.
     ------------------------------------------------------------------ */
  function armarLinks(texto) {
    var nodes = document.querySelectorAll('a[data-wa]');
    for (var i = 0; i < nodes.length; i++) {
      var base = (nodes[i].getAttribute('href') || '').split('?')[0];
      if (base) nodes[i].setAttribute('href', base + '?text=' + encodeURIComponent(texto));
    }
  }

  var LANGS = ['es', 'en', 'pt', 'fr', 'de', 'it'];
  var FALLBACK = 'en';

  /* Idiomas en los que se puede atender la sesion. Al visitante que llega
     en cualquier otro se le avisa antes de que escriba, y el mensaje que
     se autocompleta en WhatsApp sale en ingles. */
  var SPOKEN = ['es', 'en'];

  var DICT = {

    es: {
      desc: 'Puesta a punto de PC 100% a distancia: más FPS, menos temperatura, menos ruido. {anios} años optimizando equipos.',
      eyebrow_hero: 'Puesta a punto a distancia · desde 2011',
      h1: '<span>Más <em>rápida</em></span><span>que nueva</span>',
      sub_exp: 'Más de <b>{anios} años</b> de experiencia.',
      cta_hero: 'Diagnóstico gratis',
      link_results: 'Ver resultados',
      note_hero: 'Sin mover la máquina · Respondo el mismo día',
      m_fps: 'FPS promedio',
      m_low: 'FPS 1% low',
      m_temp: 'Temperatura en carga',
      m_noise: 'Ruido',
      h_more: 'más es mejor',
      h_low: 'fluidez real',
      h_less: 'menos es mejor',
      before: 'Antes',
      after: 'Después',
      d_fps: '×2,5',
      d_low: '×3,8',
      d_temp: '−27°',
      d_noise: '−14',
      foot_panel: 'Equipo real de un cliente: mismo juego, misma configuración gráfica, misma herramienta de medición.<br>Cada máquina arranca de un estado distinto — el diagnóstico dice cuánto se puede ganar en la tuya.',
      s_price: 'Precio por sesión promedio',
      s_session: 'Duración promedio',
      sec_steps: 'Qué le hago a tu PC',
      steps_meta: '4 pasos · en orden',
      st1_t: 'Conexión a distancia',
      st1_d: 'Ves en pantalla todo lo que hago.',
      st2_t: 'Diagnóstico',
      st2_d: 'Verifico el estado general de tu PC.',
      st3_t: 'Afinado',
      st3_d: 'Más de 790 configuraciones.',
      st4_t: 'Verificación',
      st4_d: 'Ves las mejoras de la operación.',
      eyebrow_close: 'Cupos limitados por semana',
      close_h: '¿Arrancamos?',
      cta_close: 'Pedir mi diagnóstico gratis',
      note_close: 'Coordinamos día y horario',
      session_lang: 'Las sesiones son en español o inglés.',
      f_lema: 'Vos disfrutás. De lo técnico nos ocupamos nosotros.',
      f_title: 'Reservá tu diagnóstico gratis',
      f_sub: 'Son 30 segundos. Te respondo por WhatsApp el mismo día.',
      f_nombre: 'Nombre',
      f_nombre_ph: 'Tu nombre',
      f_tel: 'Número de WhatsApp',
      f_tel_ph: 'Tu número',
      f_pais: 'País',
      f_tel_eco: 'Te escribo acá:',
      f_tel_falta: 'Faltan dígitos',
      f_pc: '¿Qué tipo de PC tenés?',
      f_pc1: 'Notebook',
      f_pc2: 'PC de escritorio',
      f_prob: '¿Qué te gustaría resolver?',
      f_p1: 'Juegos lentos (pocos FPS)',
      f_p2: 'Anda lenta en general',
      f_p3: 'Optimización general',
      f_p4: 'Tirones o microcortes cuando juego',
      f_p5: 'Mi equipo no rinde como debería',
      f_p6: 'Streameo/juego a la vez y no responde',
      f_p7: 'No sé qué tiene, quiero que ande mejor',
      f_elegi: 'Elegí una opción',
      f_ok: 'Entiendo que el diagnóstico es gratuito y 100% a distancia. El precio y la duración final del servicio pueden variar según las características de mi PC, mi velocidad de internet y la complejidad de la operación.',
      f_enviar: 'Confirmar diagnóstico gratis',
      f_abriendo: 'Abriendo WhatsApp…',
      f_escape: '¿No se abrió? Abrilo acá',
      f_cerrar: 'Cerrar',
      f_falta: 'Te falta completar esto',
      f_msg: '¡Hola! Soy {nombre}. Quiero el - DIAGNÓSTICO GRATIS - para mi {pc}. Lo que me gustaría resolver: {problema}.',
      wa: 'Hola! Quiero una puesta a punto de mi PC',
      t_sec: 'Ahora sí nuestros clientes disfrutan',
      t_ant: 'Más recientes',
      t_sig: 'Más antiguos',
      t_pag: 'Página {n}',
      t_leer: 'Leer más',
      t_ordenar: 'Ordenar',
      t_ord_fecha: 'Recientes',
      t_ord_mas: 'Mayor',
      t_ord_menos: 'Menor',
      nav_aria: 'Secciones',
      nav_precio: 'Precio',
      nav_servicio: 'Servicio',
      nav_resultados: 'Resultados',
      nav_opiniones: 'Testimonios',
      nav_contacto: 'Contacto',
      t_estrellas: '{n} de 5 estrellas',
      t_una: '1 testimonio',
      t_varias: '{n} testimonios',
      tf_cargando: 'Revisando el link…',
      tf_title: '¿Cómo te fue?',
      tf_sub: 'Tu opinión aparece en la página y ayuda a otros a decidirse.',
      tf_rating: '¿Cuántas estrellas le das?',
      tf_e1: '1 estrella',
      tf_e2: '2 estrellas',
      tf_e3: '3 estrellas',
      tf_e4: '4 estrellas',
      tf_e5: '5 estrellas',
      tf_nombre: 'Tu nombre',
      tf_nombre_ph: 'Como querés que aparezca',
      tf_texto: 'Tu experiencia',
      tf_texto_ph: '¿Cómo andaba tu PC antes y cómo anda ahora?',
      tf_enviar: 'Publicar mi opinión',
      tf_corto: 'Contá un poco más',
      tf_largo: 'Es demasiado largo: el máximo son 500 caracteres',
      tf_error: 'No se pudo enviar. Probá de nuevo en un momento.',
      tf_gracias_h: '¡Gracias!',
      tf_gracias: 'Tu opinión ya está publicada.',
      tf_ver: 'Verla en el sitio',
      tf_ir: 'Ir al sitio',
      tf_usado: 'Este link ya se usó',
      tf_usado_d: 'Cada link sirve para una sola opinión. Si querés cambiar algo, escribime por WhatsApp.',
      tf_vencido: 'Este link venció',
      tf_vencido_d: 'Los links duran unos días. Pedime uno nuevo por WhatsApp.',
      tf_invalido: 'Este link no funciona',
      tf_invalido_d: 'Revisá que esté completo o pedime uno nuevo por WhatsApp.'
    },

    en: {
      desc: '100% remote PC tune-up: more FPS, lower temperatures, less noise. {anios} years optimizing rigs.',
      eyebrow_hero: 'Remote PC tune-up · since 2011',
      h1: '<span><em>Faster</em></span><span>than new</span>',
      sub_exp: 'More than <b>{anios} years</b> of experience.',
      cta_hero: 'Free diagnosis',
      link_results: 'See results',
      note_hero: 'Your PC never leaves your desk · Same-day reply',
      m_fps: 'Average FPS',
      m_low: '1% low FPS',
      m_temp: 'Temperature under load',
      m_noise: 'Noise',
      h_more: 'higher is better',
      h_low: 'real smoothness',
      h_less: 'lower is better',
      before: 'Before',
      after: 'After',
      d_fps: '×2.5',
      d_low: '×3.8',
      d_temp: '−27°',
      d_noise: '−14',
      foot_panel: "A real customer's rig: same game, same graphics settings, same measuring tool.<br>Every machine starts from a different place — the diagnosis tells you what yours can gain.",
      s_price: 'Average price per session',
      s_session: 'Average length',
      sec_steps: 'What I do to your PC',
      steps_meta: '4 steps · in order',
      st1_t: 'Remote session',
      st1_d: 'You watch everything I do, on your screen.',
      st2_t: 'Diagnosis',
      st2_d: 'I check the overall state of your PC.',
      st3_t: 'Tuning',
      st3_d: 'More than 790 settings.',
      st4_t: 'Verification',
      st4_d: 'You see the improvements from the session.',
      eyebrow_close: 'Limited slots each week',
      close_h: 'Shall we?',
      cta_close: 'Get my free diagnosis',
      note_close: "We'll pick a day and time",
      session_lang: 'Sessions are run in Spanish or English.',
      f_lema: 'You just enjoy it. We take care of the technical side.',
      f_title: 'Book your free diagnosis',
      f_sub: 'Takes 30 seconds. I reply on WhatsApp the same day.',
      f_nombre: 'Name',
      f_nombre_ph: 'Your name',
      f_tel: 'WhatsApp number',
      f_tel_ph: 'Your number',
      f_pais: 'Country',
      f_tel_eco: 'I\'ll message you here:',
      f_tel_falta: 'A few digits missing',
      f_pc: 'What kind of PC do you have?',
      f_pc1: 'Laptop',
      f_pc2: 'Desktop PC',
      f_prob: 'What would you like to fix?',
      f_p1: 'Slow games (low FPS)',
      f_p2: 'Generally slow',
      f_p3: 'General tune-up',
      f_p4: 'Stuttering or micro-freezes when I play',
      f_p5: 'My PC doesn\'t perform as it should',
      f_p6: 'I stream and play at the same time and it can\'t keep up',
      f_p7: 'Not sure what\'s wrong, I just want it faster',
      f_elegi: 'Pick one',
      f_ok: 'I understand the diagnosis is free and 100% remote. The final price and duration may vary depending on my PC, my internet speed and the complexity of the job.',
      f_enviar: 'Confirm free diagnosis',
      f_abriendo: 'Opening WhatsApp…',
      f_escape: 'Didn’t open? Open it here',
      f_cerrar: 'Close',
      f_falta: 'This one is still missing',
      f_msg: 'Hi! I\'m {nombre}. I want the - FREE DIAGNOSIS - for my {pc}. What I\'d like to fix: {problema}.',
      wa: 'Hi! I want a PC tune-up',
      t_sec: 'Now our customers can truly enjoy it',
      t_ant: 'Newer',
      t_sig: 'Older',
      t_pag: 'Page {n}',
      t_leer: 'Read more',
      t_ordenar: 'Sort',
      t_ord_fecha: 'Newest',
      t_ord_mas: 'Highest',
      t_ord_menos: 'Lowest',
      nav_aria: 'Sections',
      nav_precio: 'Pricing',
      nav_servicio: 'Service',
      nav_resultados: 'Results',
      nav_opiniones: 'Testimonials',
      nav_contacto: 'Contact',
      t_estrellas: '{n} out of 5 stars',
      t_una: '1 testimonial',
      t_varias: '{n} testimonials',
      tf_cargando: 'Checking your link…',
      tf_title: 'How did it go?',
      tf_sub: 'Your review is shown on the site and helps others decide.',
      tf_rating: 'How many stars would you give it?',
      tf_e1: '1 star',
      tf_e2: '2 stars',
      tf_e3: '3 stars',
      tf_e4: '4 stars',
      tf_e5: '5 stars',
      tf_nombre: 'Your name',
      tf_nombre_ph: 'How you want it to appear',
      tf_texto: 'Your experience',
      tf_texto_ph: 'How was your PC running before, and how is it now?',
      tf_enviar: 'Post my review',
      tf_corto: 'Tell us a bit more',
      tf_largo: 'Too long: the limit is 500 characters',
      tf_error: 'Couldn’t send it. Please try again in a moment.',
      tf_gracias_h: 'Thank you!',
      tf_gracias: 'Your review is now live.',
      tf_ver: 'See it on the site',
      tf_ir: 'Go to the site',
      tf_usado: 'This link has already been used',
      tf_usado_d: 'Each link is good for one review. If you want to change something, message me on WhatsApp.',
      tf_vencido: 'This link has expired',
      tf_vencido_d: 'Links last a few days. Ask me for a new one on WhatsApp.',
      tf_invalido: 'This link doesn’t work',
      tf_invalido_d: 'Check that it’s complete, or ask me for a new one on WhatsApp.'
    },

    pt: {
      desc: 'Otimização de PC 100% a distância: mais FPS, menos temperatura, menos ruído. {anios} anos otimizando máquinas.',
      eyebrow_hero: 'Otimização a distância · desde 2011',
      h1: '<span>Mais <em>rápido</em></span><span>que novo</span>',
      sub_exp: 'Mais de <b>{anios} anos</b> de experiência.',
      cta_hero: 'Diagnóstico grátis',
      link_results: 'Ver resultados',
      note_hero: 'Sem sair de casa · Respondo no mesmo dia',
      m_fps: 'FPS médio',
      m_low: 'FPS 1% low',
      m_temp: 'Temperatura em carga',
      m_noise: 'Ruído',
      h_more: 'mais é melhor',
      h_low: 'fluidez real',
      h_less: 'menos é melhor',
      before: 'Antes',
      after: 'Depois',
      d_fps: '×2,5',
      d_low: '×3,8',
      d_temp: '−27°',
      d_noise: '−14',
      foot_panel: 'Máquina real de um cliente: mesmo jogo, mesma configuração gráfica, mesma ferramenta de medição.<br>Cada máquina parte de um estado diferente — o diagnóstico diz quanto a sua pode ganhar.',
      s_price: 'Preço médio por sessão',
      s_session: 'Duração média',
      sec_steps: 'O que eu faço no seu PC',
      steps_meta: '4 passos · em ordem',
      st1_t: 'Conexão a distância',
      st1_d: 'Você vê na tela tudo o que eu faço.',
      st2_t: 'Diagnóstico',
      st2_d: 'Verifico o estado geral do seu PC.',
      st3_t: 'Ajuste',
      st3_d: 'Mais de 790 configurações.',
      st4_t: 'Verificação',
      st4_d: 'Você vê as melhorias da operação.',
      eyebrow_close: 'Vagas limitadas por semana',
      close_h: 'Vamos?',
      cta_close: 'Quero meu diagnóstico grátis',
      note_close: 'Combinamos dia e horário',
      session_lang: 'As sessões são feitas em espanhol ou inglês.',
      /* el mensaje sale en ingles: es el idioma en que se puede responder */
      f_lema: 'Você aproveita. Da parte técnica cuidamos nós.',
      f_title: 'Agende seu diagnóstico grátis',
      f_sub: 'Leva 30 segundos. Respondo pelo WhatsApp no mesmo dia.',
      f_nombre: 'Nome',
      f_nombre_ph: 'Seu nome',
      f_tel: 'Número de WhatsApp',
      f_tel_ph: 'Seu número',
      f_pais: 'País',
      f_tel_eco: 'Escrevo para você aqui:',
      f_tel_falta: 'Faltam dígitos',
      f_pc: 'Que tipo de PC você tem?',
      f_pc1: 'Notebook',
      f_pc2: 'PC de mesa',
      f_prob: 'O que você gostaria de resolver?',
      f_p1: 'Jogos lentos (FPS baixo)',
      f_p2: 'Lento em geral',
      f_p3: 'Otimização geral',
      f_p4: 'Travadas ou microtravamentos quando jogo',
      f_p5: 'Meu PC não rende como deveria',
      f_p6: 'Faço stream e jogo ao mesmo tempo e ele não dá conta',
      f_p7: 'Não sei o que tem, quero que ande melhor',
      f_elegi: 'Escolha uma opção',
      f_ok: 'Entendo que o diagnóstico é gratuito e 100% a distância. O preço e a duração final do serviço podem variar conforme as características do meu PC, minha velocidade de internet e a complexidade da operação.',
      f_enviar: 'Confirmar diagnóstico grátis',
      f_abriendo: 'Abrindo o WhatsApp…',
      f_escape: 'Não abriu? Abra aqui',
      f_cerrar: 'Fechar',
      f_falta: 'Falta preencher isto',
      f_msg: 'Olá! Sou {nombre}. Quero o - DIAGNÓSTICO GRÁTIS - para o meu {pc}. O que eu gostaria de resolver: {problema}.',
      wa: 'Hi! I want a PC tune-up',
      t_sec: 'Agora sim nossos clientes aproveitam',
      t_ant: 'Mais recentes',
      t_sig: 'Mais antigas',
      t_pag: 'Página {n}',
      t_leer: 'Ler mais',
      t_ordenar: 'Ordenar',
      t_ord_fecha: 'Recentes',
      t_ord_mas: 'Maior',
      t_ord_menos: 'Menor',
      nav_aria: 'Seções',
      nav_precio: 'Preço',
      nav_servicio: 'Serviço',
      nav_resultados: 'Resultados',
      nav_opiniones: 'Depoimentos',
      nav_contacto: 'Contato',
      t_estrellas: '{n} de 5 estrelas',
      t_una: '1 depoimento',
      t_varias: '{n} depoimentos',
      tf_cargando: 'Verificando o link…',
      tf_title: 'Como foi?',
      tf_sub: 'Sua avaliação aparece no site e ajuda outras pessoas a decidir.',
      tf_rating: 'Quantas estrelas você dá?',
      tf_e1: '1 estrela',
      tf_e2: '2 estrelas',
      tf_e3: '3 estrelas',
      tf_e4: '4 estrelas',
      tf_e5: '5 estrelas',
      tf_nombre: 'Seu nome',
      tf_nombre_ph: 'Como você quer que apareça',
      tf_texto: 'Sua experiência',
      tf_texto_ph: 'Como seu PC funcionava antes e como funciona agora?',
      tf_enviar: 'Publicar minha avaliação',
      tf_corto: 'Conte um pouco mais',
      tf_largo: 'Muito longo: o máximo é de 500 caracteres',
      tf_error: 'Não foi possível enviar. Tente de novo em instantes.',
      tf_gracias_h: 'Obrigado!',
      tf_gracias: 'Sua avaliação já está publicada.',
      tf_ver: 'Ver no site',
      tf_ir: 'Ir para o site',
      tf_usado: 'Este link já foi usado',
      tf_usado_d: 'Cada link vale para uma única avaliação. Se quiser mudar algo, me chame no WhatsApp.',
      tf_vencido: 'Este link expirou',
      tf_vencido_d: 'Os links duram alguns dias. Peça um novo pelo WhatsApp.',
      tf_invalido: 'Este link não funciona',
      tf_invalido_d: 'Confira se está completo ou peça um novo pelo WhatsApp.'
    },

    fr: {
      desc: 'Optimisation PC 100 % à distance : plus de FPS, moins de chaleur, moins de bruit. {anios} ans de métier.',
      eyebrow_hero: 'Optimisation PC à distance · depuis 2011',
      h1: '<span>Plus <em>rapide</em></span><span>que neuf</span>',
      sub_exp: 'Plus de <b>{anios} ans</b> d’expérience.',
      cta_hero: 'Diagnostic gratuit',
      link_results: 'Voir les résultats',
      note_hero: 'Sans déplacer la machine · Réponse le jour même',
      m_fps: 'FPS moyens',
      m_low: 'FPS 1% low',
      m_temp: 'Température en charge',
      m_noise: 'Bruit',
      h_more: "plus, c'est mieux",
      h_low: 'fluidité réelle',
      h_less: "moins, c'est mieux",
      before: 'Avant',
      after: 'Après',
      d_fps: '×2,5',
      d_low: '×3,8',
      d_temp: '−27°',
      d_noise: '−14',
      foot_panel: "Machine réelle d'un client : même jeu, mêmes réglages graphiques, même outil de mesure.<br>Chaque machine part d'un état différent — le diagnostic dit ce que la vôtre peut gagner.",
      s_price: 'Prix moyen par session',
      s_session: 'Durée moyenne',
      sec_steps: 'Ce que je fais à votre PC',
      steps_meta: '4 étapes · dans l’ordre',
      st1_t: 'Connexion à distance',
      st1_d: "Vous voyez à l'écran tout ce que je fais.",
      st2_t: 'Diagnostic',
      st2_d: "Je vérifie l'état général de votre PC.",
      st3_t: 'Réglages',
      st3_d: 'Plus de 790 réglages.',
      st4_t: 'Vérification',
      st4_d: "Vous voyez les améliorations de l'intervention.",
      eyebrow_close: 'Places limitées chaque semaine',
      close_h: 'On commence ?',
      cta_close: 'Obtenir mon diagnostic gratuit',
      note_close: 'On choisit le jour et l’heure',
      session_lang: 'Les sessions se déroulent en espagnol ou en anglais.',
      f_lema: 'Vous profitez. La technique, on s\'en occupe.',
      f_title: 'Réservez votre diagnostic gratuit',
      f_sub: '30 secondes. Je réponds sur WhatsApp le jour même.',
      f_nombre: 'Prénom',
      f_nombre_ph: 'Votre prénom',
      f_tel: 'Numéro WhatsApp',
      f_tel_ph: 'Votre numéro',
      f_pais: 'Pays',
      f_tel_eco: 'Je vous écris ici :',
      f_tel_falta: 'Il manque des chiffres',
      f_pc: 'Quel type de PC avez-vous ?',
      f_pc1: 'Ordinateur portable',
      f_pc2: 'PC de bureau',
      f_prob: 'Qu\'aimeriez-vous résoudre ?',
      f_p1: 'Jeux lents (peu de FPS)',
      f_p2: 'Lent en général',
      f_p3: 'Optimisation générale',
      f_p4: 'Saccades ou micro-coupures quand je joue',
      f_p5: 'Mon PC n\'est pas aussi performant qu\'il devrait l\'être',
      f_p6: 'Je streame et je joue en même temps et il ne suit pas',
      f_p7: 'Je ne sais pas ce qu\'il a, je veux qu\'il aille mieux',
      f_elegi: 'Choisissez une option',
      f_ok: 'Je comprends que le diagnostic est gratuit et 100 % à distance. Le prix et la durée finale du service peuvent varier selon les caractéristiques de mon PC, ma connexion et la complexité de l\'intervention.',
      f_enviar: 'Confirmer le diagnostic gratuit',
      f_abriendo: 'Ouverture de WhatsApp…',
      f_escape: 'Ça ne s’ouvre pas ? Ouvrez-le ici',
      f_cerrar: 'Fermer',
      f_falta: 'Il manque encore ceci',
      f_msg: 'Bonjour ! Je suis {nombre}. Je veux le - DIAGNOSTIC GRATUIT - pour mon {pc}. Ce que j\'aimerais résoudre : {problema}.',
      wa: 'Hi! I want a PC tune-up',
      t_sec: 'Maintenant, nos clients profitent vraiment',
      t_ant: 'Plus récents',
      t_sig: 'Plus anciens',
      t_pag: 'Page {n}',
      t_leer: 'Lire la suite',
      t_ordenar: 'Trier',
      t_ord_fecha: 'Récents',
      t_ord_mas: 'Meilleurs',
      t_ord_menos: 'Moins bons',
      nav_aria: 'Sections',
      nav_precio: 'Tarif',
      nav_servicio: 'Service',
      nav_resultados: 'Résultats',
      nav_opiniones: 'Témoignages',
      nav_contacto: 'Contact',
      t_estrellas: '{n} étoiles sur 5',
      t_una: '1 témoignage',
      t_varias: '{n} témoignages',
      tf_cargando: 'Vérification du lien…',
      tf_title: 'Comment ça s’est passé ?',
      tf_sub: 'Votre avis s’affiche sur le site et aide d’autres personnes à se décider.',
      tf_rating: 'Combien d’étoiles donnez-vous ?',
      tf_e1: '1 étoile',
      tf_e2: '2 étoiles',
      tf_e3: '3 étoiles',
      tf_e4: '4 étoiles',
      tf_e5: '5 étoiles',
      tf_nombre: 'Votre nom',
      tf_nombre_ph: 'Tel que vous voulez qu’il apparaisse',
      tf_texto: 'Votre expérience',
      tf_texto_ph: 'Comment tournait votre PC avant, et maintenant ?',
      tf_enviar: 'Publier mon avis',
      tf_corto: 'Dites-en un peu plus',
      tf_largo: 'Trop long : 500 caractères maximum',
      tf_error: 'L’envoi a échoué. Réessayez dans un instant.',
      tf_gracias_h: 'Merci !',
      tf_gracias: 'Votre avis est en ligne.',
      tf_ver: 'Le voir sur le site',
      tf_ir: 'Aller sur le site',
      tf_usado: 'Ce lien a déjà été utilisé',
      tf_usado_d: 'Chaque lien ne sert qu’à un seul avis. Pour modifier quelque chose, écrivez-moi sur WhatsApp.',
      tf_vencido: 'Ce lien a expiré',
      tf_vencido_d: 'Les liens durent quelques jours. Demandez-m’en un nouveau sur WhatsApp.',
      tf_invalido: 'Ce lien ne fonctionne pas',
      tf_invalido_d: 'Vérifiez qu’il est complet, ou demandez-m’en un nouveau sur WhatsApp.'
    },

    de: {
      desc: 'PC-Optimierung aus der Ferne: mehr FPS, weniger Hitze, weniger Lärm. {anios} Jahre Erfahrung.',
      eyebrow_hero: 'PC-Optimierung per Fernwartung · seit 2011',
      h1: '<span><em>Schneller</em></span><span>als neu</span>',
      sub_exp: 'Über <b>{anios} Jahre</b> Erfahrung.',
      cta_hero: 'Kostenlose Diagnose',
      link_results: 'Ergebnisse ansehen',
      note_hero: 'Der Rechner bleibt bei dir · Antwort am selben Tag',
      m_fps: 'Durchschnittliche FPS',
      m_low: '1% low FPS',
      m_temp: 'Temperatur unter Last',
      m_noise: 'Lautstärke',
      h_more: 'mehr ist besser',
      h_low: 'echte Laufruhe',
      h_less: 'weniger ist besser',
      before: 'Vorher',
      after: 'Nachher',
      d_fps: '×2,5',
      d_low: '×3,8',
      d_temp: '−27°',
      d_noise: '−14',
      foot_panel: 'Echter Rechner eines Kunden: gleiches Spiel, gleiche Grafikeinstellungen, gleiches Messwerkzeug.<br>Jede Maschine startet anders — die Diagnose zeigt, was bei dir drin ist.',
      s_price: 'Durchschnittspreis pro Sitzung',
      s_session: 'Durchschnittliche Dauer',
      sec_steps: 'Was ich mit deinem PC mache',
      steps_meta: '4 Schritte · der Reihe nach',
      st1_t: 'Fernzugriff',
      st1_d: 'Du siehst auf dem Bildschirm alles, was ich mache.',
      st2_t: 'Diagnose',
      st2_d: 'Ich prüfe den Gesamtzustand deines PCs.',
      st3_t: 'Feinabstimmung',
      st3_d: 'Über 790 Einstellungen.',
      st4_t: 'Nachweis',
      st4_d: 'Du siehst, was die Optimierung gebracht hat.',
      eyebrow_close: 'Begrenzte Plätze pro Woche',
      close_h: 'Legen wir los?',
      cta_close: 'Kostenlose Diagnose anfragen',
      note_close: 'Wir finden Tag und Uhrzeit',
      session_lang: 'Die Sitzungen finden auf Spanisch oder Englisch statt.',
      f_lema: 'Du genießt. Um die Technik kümmern wir uns.',
      f_title: 'Sichere dir deine kostenlose Diagnose',
      f_sub: 'Dauert 30 Sekunden. Ich antworte noch am selben Tag über WhatsApp.',
      f_nombre: 'Name',
      f_nombre_ph: 'Dein Name',
      f_tel: 'WhatsApp-Nummer',
      f_tel_ph: 'Deine Nummer',
      f_pais: 'Land',
      f_tel_eco: 'Hier schreibe ich dir:',
      f_tel_falta: 'Es fehlen noch Ziffern',
      f_pc: 'Was für einen PC hast du?',
      f_pc1: 'Notebook',
      f_pc2: 'Desktop-PC',
      f_prob: 'Was möchtest du verbessern?',
      f_p1: 'Spiele laufen langsam (wenig FPS)',
      f_p2: 'Generell langsam',
      f_p3: 'Allgemeine Optimierung',
      f_p4: 'Ruckler oder Mikroruckler beim Spielen',
      f_p5: 'Mein PC leistet nicht, was er sollte',
      f_p6: 'Ich streame und spiele gleichzeitig und er kommt nicht mit',
      f_p7: 'Ich weiß nicht, was los ist — er soll besser laufen',
      f_elegi: 'Bitte auswählen',
      f_ok: 'Mir ist klar, dass die Diagnose kostenlos und komplett aus der Ferne erfolgt. Preis und Dauer des Dienstes können je nach meinem PC, meiner Internetgeschwindigkeit und dem Aufwand abweichen.',
      f_enviar: 'Kostenlose Diagnose bestätigen',
      f_abriendo: 'WhatsApp wird geöffnet…',
      f_escape: 'Hat sich nicht geöffnet? Hier öffnen',
      f_cerrar: 'Schließen',
      f_falta: 'Das fehlt noch',
      f_msg: 'Hallo! Ich bin {nombre}. Ich möchte die - KOSTENLOSE DIAGNOSE - für meinen {pc}. Was ich verbessern möchte: {problema}.',
      wa: 'Hi! I want a PC tune-up',
      t_sec: 'Jetzt können unsere Kunden richtig genießen',
      t_ant: 'Neuere',
      t_sig: 'Ältere',
      t_pag: 'Seite {n}',
      t_leer: 'Weiterlesen',
      t_ordenar: 'Sortieren',
      t_ord_fecha: 'Neueste',
      t_ord_mas: 'Beste',
      t_ord_menos: 'Schlechteste',
      nav_aria: 'Bereiche',
      nav_precio: 'Preis',
      nav_servicio: 'Service',
      nav_resultados: 'Ergebnisse',
      nav_opiniones: 'Kundenstimmen',
      nav_contacto: 'Kontakt',
      t_estrellas: '{n} von 5 Sternen',
      t_una: '1 Kundenstimme',
      t_varias: '{n} Kundenstimmen',
      tf_cargando: 'Link wird geprüft…',
      tf_title: 'Wie war es?',
      tf_sub: 'Ihre Bewertung erscheint auf der Seite und hilft anderen bei der Entscheidung.',
      tf_rating: 'Wie viele Sterne geben Sie?',
      tf_e1: '1 Stern',
      tf_e2: '2 Sterne',
      tf_e3: '3 Sterne',
      tf_e4: '4 Sterne',
      tf_e5: '5 Sterne',
      tf_nombre: 'Ihr Name',
      tf_nombre_ph: 'So, wie er erscheinen soll',
      tf_texto: 'Ihre Erfahrung',
      tf_texto_ph: 'Wie lief Ihr PC vorher und wie läuft er jetzt?',
      tf_enviar: 'Bewertung veröffentlichen',
      tf_corto: 'Erzählen Sie etwas mehr',
      tf_largo: 'Zu lang: maximal 500 Zeichen',
      tf_error: 'Senden fehlgeschlagen. Bitte gleich noch einmal versuchen.',
      tf_gracias_h: 'Danke!',
      tf_gracias: 'Ihre Bewertung ist online.',
      tf_ver: 'Auf der Seite ansehen',
      tf_ir: 'Zur Seite',
      tf_usado: 'Dieser Link wurde bereits verwendet',
      tf_usado_d: 'Jeder Link gilt für eine einzige Bewertung. Wenn Sie etwas ändern möchten, schreiben Sie mir auf WhatsApp.',
      tf_vencido: 'Dieser Link ist abgelaufen',
      tf_vencido_d: 'Links gelten nur ein paar Tage. Fragen Sie mich auf WhatsApp nach einem neuen.',
      tf_invalido: 'Dieser Link funktioniert nicht',
      tf_invalido_d: 'Prüfen Sie, ob er vollständig ist, oder fragen Sie mich auf WhatsApp nach einem neuen.'
    },

    it: {
      desc: 'Ottimizzazione PC 100% a distanza: più FPS, meno temperatura, meno rumore. {anios} anni di esperienza.',
      eyebrow_hero: 'Ottimizzazione PC a distanza · dal 2011',
      h1: '<span>Più <em>veloce</em></span><span>che nuovo</span>',
      sub_exp: 'Oltre <b>{anios} anni</b> di esperienza.',
      cta_hero: 'Diagnosi gratuita',
      link_results: 'Vedi i risultati',
      note_hero: "Il PC resta dov'è · Risposta lo stesso giorno",
      m_fps: 'FPS medi',
      m_low: 'FPS 1% low',
      m_temp: 'Temperatura sotto carico',
      m_noise: 'Rumore',
      h_more: 'più è meglio',
      h_low: 'fluidità reale',
      h_less: 'meno è meglio',
      before: 'Prima',
      after: 'Dopo',
      d_fps: '×2,5',
      d_low: '×3,8',
      d_temp: '−27°',
      d_noise: '−14',
      foot_panel: 'Macchina reale di un cliente: stesso gioco, stesse impostazioni grafiche, stesso strumento di misura.<br>Ogni macchina parte da uno stato diverso — la diagnosi dice quanto puoi guadagnare sulla tua.',
      s_price: 'Prezzo medio per sessione',
      s_session: 'Durata media',
      sec_steps: 'Cosa faccio al tuo PC',
      steps_meta: '4 passi · in ordine',
      st1_t: 'Connessione a distanza',
      st1_d: 'Vedi sullo schermo tutto quello che faccio.',
      st2_t: 'Diagnosi',
      st2_d: 'Verifico lo stato generale del tuo PC.',
      st3_t: 'Messa a punto',
      st3_d: 'Oltre 790 impostazioni.',
      st4_t: 'Verifica',
      st4_d: "Vedi i miglioramenti dell'intervento.",
      eyebrow_close: 'Posti limitati ogni settimana',
      close_h: 'Partiamo?',
      cta_close: 'Voglio la mia diagnosi gratuita',
      note_close: 'Concordiamo giorno e ora',
      session_lang: 'Le sessioni si svolgono in spagnolo o in inglese.',
      f_lema: 'Tu pensa a divertirti. Alla parte tecnica pensiamo noi.',
      f_title: 'Prenota la tua diagnosi gratuita',
      f_sub: 'Ci vogliono 30 secondi. Rispondo su WhatsApp lo stesso giorno.',
      f_nombre: 'Nome',
      f_nombre_ph: 'Il tuo nome',
      f_tel: 'Numero WhatsApp',
      f_tel_ph: 'Il tuo numero',
      f_pais: 'Paese',
      f_tel_eco: 'Ti scrivo qui:',
      f_tel_falta: 'Mancano delle cifre',
      f_pc: 'Che tipo di PC hai?',
      f_pc1: 'Portatile',
      f_pc2: 'PC fisso',
      f_prob: 'Cosa vorresti risolvere?',
      f_p1: 'Giochi lenti (pochi FPS)',
      f_p2: 'Lento in generale',
      f_p3: 'Ottimizzazione generale',
      f_p4: 'Scatti o microblocchi quando gioco',
      f_p5: 'Il mio PC non rende come dovrebbe',
      f_p6: 'Faccio streaming e gioco insieme e non ce la fa',
      f_p7: 'Non so cosa abbia, voglio che vada meglio',
      f_elegi: 'Scegli un\'opzione',
      f_ok: 'Capisco che la diagnosi è gratuita e totalmente a distanza. Il prezzo e la durata finale del servizio possono variare in base alle caratteristiche del mio PC, alla mia connessione e alla complessità dell\'intervento.',
      f_enviar: 'Conferma diagnosi gratuita',
      f_abriendo: 'Apertura di WhatsApp…',
      f_escape: 'Non si è aperto? Aprilo qui',
      f_cerrar: 'Chiudi',
      f_falta: 'Manca ancora questo',
      f_msg: 'Ciao! Sono {nombre}. Voglio la - DIAGNOSI GRATUITA - per il mio {pc}. Cosa vorrei risolvere: {problema}.',
      wa: 'Hi! I want a PC tune-up',
      t_sec: 'Adesso sì che i nostri clienti si divertono',
      t_ant: 'Più recenti',
      t_sig: 'Meno recenti',
      t_pag: 'Pagina {n}',
      t_leer: 'Leggi tutto',
      t_ordenar: 'Ordina',
      t_ord_fecha: 'Recenti',
      t_ord_mas: 'Migliori',
      t_ord_menos: 'Peggiori',
      nav_aria: 'Sezioni',
      nav_precio: 'Prezzo',
      nav_servicio: 'Servizio',
      nav_resultados: 'Risultati',
      nav_opiniones: 'Testimonianze',
      nav_contacto: 'Contatti',
      t_estrellas: '{n} stelle su 5',
      t_una: '1 testimonianza',
      t_varias: '{n} testimonianze',
      tf_cargando: 'Controllo del link…',
      tf_title: 'Com’è andata?',
      tf_sub: 'La tua recensione compare sul sito e aiuta altri a decidere.',
      tf_rating: 'Quante stelle dai?',
      tf_e1: '1 stella',
      tf_e2: '2 stelle',
      tf_e3: '3 stelle',
      tf_e4: '4 stelle',
      tf_e5: '5 stelle',
      tf_nombre: 'Il tuo nome',
      tf_nombre_ph: 'Come vuoi che appaia',
      tf_texto: 'La tua esperienza',
      tf_texto_ph: 'Come andava il tuo PC prima e come va adesso?',
      tf_enviar: 'Pubblica la recensione',
      tf_corto: 'Racconta qualcosa in più',
      tf_largo: 'Troppo lungo: massimo 500 caratteri',
      tf_error: 'Invio non riuscito. Riprova tra un momento.',
      tf_gracias_h: 'Grazie!',
      tf_gracias: 'La tua recensione è online.',
      tf_ver: 'Vedila sul sito',
      tf_ir: 'Vai al sito',
      tf_usado: 'Questo link è già stato usato',
      tf_usado_d: 'Ogni link vale per una sola recensione. Se vuoi cambiare qualcosa, scrivimi su WhatsApp.',
      tf_vencido: 'Questo link è scaduto',
      tf_vencido_d: 'I link durano pochi giorni. Chiedimene uno nuovo su WhatsApp.',
      tf_invalido: 'Questo link non funziona',
      tf_invalido_d: 'Controlla che sia completo o chiedimene uno nuovo su WhatsApp.'
    }

  };

  /* Zonas horarias -> idioma. Solo hace falta listar las que NO son
     inglesas; el resto cae en el fallback. Se compara por prefijo. */
  var ZONES = {
    es: ['America/Argentina', 'America/Buenos_Aires', 'America/Cordoba', 'America/Mendoza',
         'America/Mexico', 'America/Tijuana', 'America/Monterrey', 'America/Bogota',
         'America/Santiago', 'America/Lima', 'America/Caracas', 'America/Montevideo',
         'America/Asuncion', 'America/La_Paz', 'America/Guayaquil', 'America/Havana',
         'America/Santo_Domingo', 'America/Guatemala', 'America/Tegucigalpa',
         'America/Managua', 'America/Costa_Rica', 'America/El_Salvador', 'America/Panama',
         'Europe/Madrid', 'Atlantic/Canary', 'Africa/Malabo'],
    pt: ['America/Sao_Paulo', 'America/Bahia', 'America/Fortaleza', 'America/Recife',
         'America/Belem', 'America/Manaus', 'America/Cuiaba', 'America/Campo_Grande',
         'America/Porto_Velho', 'America/Rio_Branco', 'America/Boa_Vista', 'America/Maceio',
         'America/Araguaina', 'America/Santarem', 'America/Noronha',
         'Europe/Lisbon', 'Atlantic/Madeira', 'Atlantic/Azores', 'Africa/Luanda',
         'Africa/Maputo', 'Africa/Bissau', 'Africa/Sao_Tome'],
    fr: ['Europe/Paris', 'Europe/Monaco', 'Europe/Luxembourg', 'Africa/Abidjan',
         'Africa/Dakar', 'Africa/Douala', 'Africa/Algiers', 'Africa/Casablanca',
         'Africa/Tunis', 'Indian/Reunion', 'America/Martinique', 'America/Guadeloupe',
         'America/Cayenne'],
    de: ['Europe/Berlin', 'Europe/Vienna', 'Europe/Zurich', 'Europe/Busingen',
         'Europe/Vaduz'],
    it: ['Europe/Rome', 'Europe/Vatican', 'Europe/San_Marino', 'Europe/Malta']
  };

  /* Pais de la IP -> idioma. Todo lo que no este listado cae en ingles. */
  var COUNTRY = {
    es: ['AR', 'MX', 'CO', 'CL', 'PE', 'VE', 'UY', 'PY', 'BO', 'EC', 'CU', 'DO',
         'GT', 'HN', 'NI', 'CR', 'SV', 'PA', 'PR', 'ES', 'GQ'],
    pt: ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL'],
    fr: ['FR', 'BE', 'LU', 'MC', 'SN', 'CI', 'CM', 'ML', 'BF', 'NE', 'TG', 'BJ',
         'GA', 'CG', 'CD', 'MG', 'TN', 'MA', 'DZ', 'HT', 'GP', 'MQ', 'RE', 'NC', 'PF'],
    de: ['DE', 'AT', 'CH', 'LI'],   /* CH: aleman es la mayoria */
    it: ['IT', 'SM', 'VA']
    /* BE va en frances: no hay holandes en la lista, y es el mas util de los dos.
       CA no esta: fuera de Quebec se habla ingles, y aca solo hay pais. */
  };

  /* Dos proveedores sin API key, con CORS abierto. Si el primero no
     contesta en 900 ms se prueba el segundo: la pagina entera espera 1,2 s. */
  var GEO = [
    { url: 'https://api.country.is/', pick: function (j) { return j.country; } },
    { url: 'https://get.geojs.io/v1/ip/country.json', pick: function (j) { return j.country; } }
  ];

  /* Nombres para el menu del header, en su propio idioma. */
  var NAMES = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', de: 'Deutsch', it: 'Italiano' };

  /* ---------- PRECIO ----------
     Solo dos monedas. La moneda sigue al PAIS, no al idioma: un mexicano
     lee la pagina en español y paga en USD; un argentino con Windows en
     ingles la lee en ingles y paga en ARS.
     El monto va como lo entiende JS (punto decimal) y se formatea despues
     segun el idioma: 89999 -> "89.999" en es, "89,999" en en. */
  var PRECIOS = {
    AR:     { monto: String(CONF.precioAR  || EMERGENCIA.precioAR),  moneda: 'ARS' },
    resto:  { monto: String(CONF.precioUSD || EMERGENCIA.precioUSD), moneda: 'USD' }
  };

  /* Zonas horarias argentinas, para acertar la moneda en el primer pintado
     mientras viaja la respuesta de la IP. */
  var ZONAS_AR = ['America/Argentina', 'America/Buenos_Aires', 'America/Cordoba',
                  'America/Mendoza', 'America/Catamarca', 'America/Jujuy', 'America/Rosario'];

  function supported(code) {
    if (!code) return null;
    code = String(code).toLowerCase().slice(0, 2);
    return LANGS.indexOf(code) > -1 ? code : null;
  }

  function fromZone() {
    var tz;
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return null; }
    for (var lang in ZONES) {
      var list = ZONES[lang];
      for (var i = 0; i < list.length; i++) {
        if (tz.indexOf(list[i]) === 0) return lang;
      }
    }
    return null;
  }

  function fromBrowser() {
    var list = navigator.languages || [navigator.language];
    for (var i = 0; i < list.length; i++) {
      var hit = supported(list[i]);
      if (hit) return hit;
    }
    return null;
  }

  /* --- numeros: un solo formateador para toda la pagina --- */

  var cache = {};
  function decimales(txt) {
    var punto = String(txt).split('.');
    return punto.length > 1 ? punto[1].length : 0;
  }
  /* lo usa tambien el conteo animado de js/plexus.js */
  window.mlpcNumero = function (valor, dec) {
    var lang = document.documentElement.lang || 'es';
    var k = lang + '|' + dec;
    if (!cache[k]) {
      cache[k] = new Intl.NumberFormat(lang, {
        minimumFractionDigits: dec, maximumFractionDigits: dec
      });
    }
    return cache[k].format(valor);
  };

  function pintarNumeros() {
    var nodes = document.querySelectorAll('[data-count]');
    for (var i = 0; i < nodes.length; i++) {
      var v = nodes[i].getAttribute('data-count');
      nodes[i].textContent = window.mlpcNumero(parseFloat(v), decimales(v));
    }
  }

  /* --- precio --- */

  function zonaEsAR() {
    var tz;
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return false; }
    for (var i = 0; i < ZONAS_AR.length; i++) {
      if (tz.indexOf(ZONAS_AR[i]) === 0) return true;
    }
    return false;
  }

  /* La frase del idioma pedido. Si falta esa traduccion cae en la
     española, y si falta el archivo entero, en la de emergencia. */
  function frase(lang) {
    var f = CONF.frase || {};
    return f[lang] || f.es || EMERGENCIA.frase;
  }

  function pintarPrecio(esAR) {
    /* Lo usa js/formulario.js para el campo de telefono: a un argentino
       se le pide el numero sin el 0 ni el 15 y con el +54 9 ya puesto;
       al resto, con su codigo de pais. El dato ya esta resuelto aca. */
    window.mlpcEsAR = !!esAR;

    var p = esAR ? PRECIOS.AR : PRECIOS.resto;
    var monto = document.getElementById('price');
    var moneda = document.getElementById('currency');
    if (!monto || !moneda) return;
    monto.setAttribute('data-count', p.monto);
    monto.textContent = window.mlpcNumero(parseFloat(p.monto), decimales(p.monto));
    moneda.textContent = ' ' + p.moneda;
  }

  /* --- pais de la IP --- */

  function fromCountry(cc) {
    if (!cc) return null;
    cc = String(cc).toUpperCase();
    for (var lang in COUNTRY) {
      if (COUNTRY[lang].indexOf(cc) > -1) return lang;
    }
    return FALLBACK;                       /* pais conocido, idioma que no tenemos */
  }

  function countryFetch(done) {
    if (!window.fetch) return done(null);
    var i = 0;
    (function next() {
      if (i >= GEO.length) return done(null);
      var p = GEO[i++];
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = window.setTimeout(function () { if (ctl) ctl.abort(); }, 900);
      window.fetch(p.url, ctl ? { signal: ctl.signal } : undefined)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          window.clearTimeout(timer);
          var cc = j && p.pick(j);
          if (!cc) return next();
          done(cc);
        })
        .catch(function () { window.clearTimeout(timer); next(); });
    })();
  }

  function apply(lang) {
    var t = DICT[lang] || DICT[FALLBACK];
    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (t[k] != null) nodes[i].textContent = conAnios(t[k]);
    }

    nodes = document.querySelectorAll('[data-i18n-html]');
    for (i = 0; i < nodes.length; i++) {
      var kh = nodes[i].getAttribute('data-i18n-html');
      if (t[kh] != null) nodes[i].innerHTML = conAnios(t[kh]);   /* el diccionario es nuestro, no entra nada de afuera */
    }

    /* atributos: data-i18n-attr="content:desc" */
    nodes = document.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < nodes.length; i++) {
      var pair = nodes[i].getAttribute('data-i18n-attr').split(':');
      if (t[pair[1]] != null) nodes[i].setAttribute(pair[0], conAnios(t[pair[1]]));
    }

    /* La frase sale de config_editor.js, que tiene una entrada por
       idioma: se muestra la del idioma detectado. */
    nodes = document.querySelectorAll('[data-frase]');
    for (i = 0; i < nodes.length; i++) {
      nodes[i].textContent = frase(lang);
    }

    /* Ya estaban armados desde el arranque; aca solo se cambia el
       mensaje al idioma del visitante. */
    armarLinks(t.wa);

    /* la duracion tambien sale del archivo editable; se deja escrita en
       data-count y la pinta pintarNumeros() como cualquier otro numero */
    var dur = document.getElementById('duracion');
    if (dur) dur.setAttribute('data-count', DURACION);

    /* separadores segun el idioma: 89.999 / 89,999 · 89,99 / 89.99 */
    pintarNumeros();

    /* aviso de idioma de la sesion: solo si no hablamos el del visitante */
    var covered = SPOKEN.indexOf(lang) > -1;
    nodes = document.querySelectorAll('[data-lang-note]');
    for (i = 0; i < nodes.length; i++) nodes[i].hidden = covered;

    /* selector del header */
    var code = document.getElementById('langCode');
    if (code) code.textContent = lang.toUpperCase();
    nodes = document.querySelectorAll('.lang__opt');
    for (i = 0; i < nodes.length; i++) {
      var on = nodes[i].getAttribute('data-lang') === lang;
      nodes[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
  }

  /* --- fuentes --- */

  function fuentesListas(done) {
    if (!document.fonts || !document.fonts.load) return done();
    /* el texto de muestra decide que subconjunto baja: sin acentos, Google
       sirve solo el basico y despues cambia la tipografia en pantalla */
    var muestra = 'MÁS RÁPIDA ÜÖÇÃÊ 0123456789';
    var caras = ['700 1em Quantico', '400 1em Quantico',
                 '400 1em Archivo', '500 1em Archivo', '600 1em Archivo'];
    var cargas = [];
    for (var i = 0; i < caras.length; i++) {
      try { cargas.push(document.fonts.load(caras[i], muestra)); } catch (e) {}
    }
    Promise.all(cargas).then(function () { return document.fonts.ready; })
      .then(done, done);      /* si alguna falla, se muestra igual */
  }

  /* --- arranque ---
     Orden: se resuelven pais (idioma + moneda) y fuentes, se ajusta todo el
     contenido y AHI se muestra y se anima. Al reves se ve el idioma por
     defecto y el cambio de tipografia en la cara. */

  var q = /[?&]lang=([a-z-]{2,5})/i.exec(location.search);
  var forced = supported(q && q[1]);        /* solo la URL puede tapar a la IP */

  /* provisorio, todavia detras de la compuerta: si la IP no contesta, esto
     es lo que se muestra */
  var current = forced || fromZone() || fromBrowser() || FALLBACK;
  apply(current);
  pintarPrecio(zonaEsAR());

  var mostrado = false;
  function mostrar() {
    if (mostrado) return;
    mostrado = true;
    document.documentElement.classList.remove('booting');
    window.mlpcListo = true;
    try { document.dispatchEvent(new CustomEvent('mlpc:listo')); } catch (e) {}
  }

  var faltan = 2;                           /* pais + fuentes */
  function paso() { if (--faltan <= 0) mostrar(); }

  /* La consulta al pais se hace SIEMPRE, incluso con ?lang= forzado: el
     idioma se puede elegir, la moneda no. Nada de esto se cachea. */
  countryFetch(function (cc) {
    if (cc) {
      /* lo usa js/formulario.js para dejar elegido el codigo de pais */
      window.mlpcPais = String(cc).toUpperCase();
      pintarPrecio(window.mlpcPais === 'AR');
      if (!forced) {                        /* si eligio idioma, no se lo toca */
        var byIp = fromCountry(cc);
        if (byIp && byIp !== current) {
          current = byIp;
          apply(current);
        }
      }
    }
    paso();
  });

  fuentesListas(paso);

  /* techo: la pagina no espera a nadie mas de 1,2 s */
  window.setTimeout(mostrar, 1200);

  /* --- selector del header: menu propio, sin guardar nada --- */

  var box = document.getElementById('langBox');
  var btn = document.getElementById('langBtn');
  var menu = document.getElementById('langMenu');

  if (box && btn && menu) {
    /* el menu se arma desde LANGS: agregar un idioma no toca el HTML */
    var items = '';
    for (var b = 0; b < LANGS.length; b++) {
      items += '<button class="lang__opt" type="button" role="option" aria-selected="false" data-lang="' +
               LANGS[b] + '"><span class="lang__abbr">' + LANGS[b].toUpperCase() + '</span>' +
               (NAMES[LANGS[b]] || LANGS[b]) + '</button>';
    }
    menu.innerHTML = items;

    var opts = menu.querySelectorAll('.lang__opt');
    var mark = menu.querySelector('[data-lang="' + current + '"]');
    if (mark) mark.setAttribute('aria-selected', 'true');

    var open = function (yes) {
      box.classList.toggle('is-open', yes);
      btn.setAttribute('aria-expanded', yes ? 'true' : 'false');
      if (yes) {
        var sel = menu.querySelector('[aria-selected="true"]') || opts[0];
        if (sel) sel.focus();
      }
    };

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      open(!box.classList.contains('is-open'));
    });

    for (var n = 0; n < opts.length; n++) {
      opts[n].addEventListener('click', function () {
        current = supported(this.getAttribute('data-lang')) || FALLBACK;
        apply(current);
        open(false);
        btn.focus();
      });
    }

    /* flechas para moverse, Escape para salir */
    menu.addEventListener('keydown', function (e) {
      var list = Array.prototype.slice.call(opts);
      var at = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        var to = (at + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
        list[to].focus();
      } else if (e.key === 'Escape' || e.key === 'Tab') {
        open(false);
        if (e.key === 'Escape') btn.focus();
      }
    });

    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(true); }
      else if (e.key === 'Escape') open(false);
    });

    document.addEventListener('click', function (e) {
      if (!box.contains(e.target)) open(false);
    });
    window.addEventListener('scroll', function () {
      if (box.classList.contains('is-open')) open(false);
    }, { passive: true });
  }
})();
