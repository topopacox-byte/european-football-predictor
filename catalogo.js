/* European Football Predictor · catálogo español 2026/27
   Se ejecuta antes de app.js y añade clubes sin borrar resultados ni pronósticos. */
(function () {
  'use strict';
  const KEY = 'efp_local_v1';
  const season = '2026/27';

  const european = [
    ['Real Madrid','España','🇪🇸',1900,'Primera División','Nacional','Comunidad de Madrid'],
    ['FC Barcelona','España','🇪🇸',1875,'Primera División','Nacional','Cataluña'],
    ['Atlético de Madrid','España','🇪🇸',1810,'Primera División','Nacional','Comunidad de Madrid'],
    ['Manchester City','Inglaterra','🏴',1910,'Europa','Internacional',''],
    ['Liverpool','Inglaterra','🏴',1885,'Europa','Internacional',''],
    ['Arsenal','Inglaterra','🏴',1850,'Europa','Internacional',''],
    ['Manchester United','Inglaterra','🏴',1815,'Europa','Internacional',''],
    ['Bayern Múnich','Alemania','🇩🇪',1905,'Europa','Internacional',''],
    ['Borussia Dortmund','Alemania','🇩🇪',1815,'Europa','Internacional',''],
    ['Bayer Leverkusen','Alemania','🇩🇪',1800,'Europa','Internacional',''],
    ['Paris Saint-Germain','Francia','🇫🇷',1870,'Europa','Internacional',''],
    ['Olympique de Marseille','Francia','🇫🇷',1760,'Europa','Internacional',''],
    ['Inter de Milán','Italia','🇮🇹',1880,'Europa','Internacional',''],
    ['AC Milan','Italia','🇮🇹',1855,'Europa','Internacional',''],
    ['Juventus','Italia','🇮🇹',1845,'Europa','Internacional',''],
    ['Napoli','Italia','🇮🇹',1815,'Europa','Internacional',''],
    ['Benfica','Portugal','🇵🇹',1810,'Europa','Internacional',''],
    ['Sporting CP','Portugal','🇵🇹',1785,'Europa','Internacional',''],
    ['Ajax','Países Bajos','🇳🇱',1795,'Europa','Internacional',''],
    ['PSV Eindhoven','Países Bajos','🇳🇱',1790,'Europa','Internacional',''],
    ['Celtic','Escocia','🏴',1735,'Europa','Internacional',''],
    ['Club Brugge','Bélgica','🇧🇪',1740,'Europa','Internacional',''],
    ['Galatasaray','Turquía','🇹🇷',1750,'Europa','Internacional',''],
    ['Shakhtar Donetsk','Ucrania','🇺🇦',1715,'Europa','Internacional','']
  ].map(([name,country,flag,elo,competition,scope,region]) =>
    ({name,country,flag,elo,competition,scope,region,group:'',season}));

  const spanish = [
    ['Athletic Club','Primera División','País Vasco'],
    ['Atlético de Madrid','Primera División','Comunidad de Madrid'],
    ['CA Osasuna','Primera División','Navarra'],
    ['Celta','Primera División','Galicia'],
    ['Deportivo Alavés','Primera División','País Vasco'],
    ['Elche CF','Primera División','Comunidad Valenciana'],
    ['FC Barcelona','Primera División','Cataluña'],
    ['Getafe CF','Primera División','Comunidad de Madrid'],
    ['Levante UD','Primera División','Comunidad Valenciana'],
    ['Málaga CF','Primera División','Andalucía'],
    ['R. Racing Club','Primera División','Cantabria'],
    ['Rayo Vallecano','Primera División','Comunidad de Madrid'],
    ['RC Deportivo','Primera División','Galicia'],
    ['RCD Espanyol de Barcelona','Primera División','Cataluña'],
    ['Real Betis','Primera División','Andalucía'],
    ['Real Madrid','Primera División','Comunidad de Madrid'],
    ['Real Sociedad','Primera División','País Vasco'],
    ['Sevilla FC','Primera División','Andalucía'],
    ['Valencia CF','Primera División','Comunidad Valenciana'],
    ['Villarreal CF','Primera División','Comunidad Valenciana'],

    ['UD Almería','Segunda División','Andalucía'],
    ['CD Castellón','Segunda División','Comunidad Valenciana'],
    ['Granada CF','Segunda División','Andalucía'],
    ['SD Eibar','Segunda División','País Vasco'],
    ['RCD Mallorca','Segunda División','Islas Baleares'],
    ['Girona FC','Segunda División','Cataluña'],
    ['Burgos CF','Segunda División','Castilla y León'],
    ['Córdoba CF','Segunda División','Andalucía'],
    ['UD Las Palmas','Segunda División','Canarias'],
    ['Real Sporting','Segunda División','Asturias'],
    ['Real Valladolid CF','Segunda División','Castilla y León'],
    ['Real Oviedo','Segunda División','Asturias'],
    ['CE Sabadell','Segunda División','Cataluña'],
    ['CD Eldense','Segunda División','Comunidad Valenciana'],
    ['CD Tenerife','Segunda División','Canarias'],
    ['CD Leganés','Segunda División','Comunidad de Madrid'],
    ['Albacete BP','Segunda División','Castilla-La Mancha'],
    ['R. Sociedad B','Segunda División','País Vasco'],
    ['Celta Fortuna','Segunda División','Galicia'],
    ['Cádiz CF','Segunda División','Andalucía'],
    ['FC Andorra','Segunda División','Andorra'],
    ['AD Ceuta FC','Segunda División','Ceuta']
  ];

  const normalize = value => String(value || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]/g, '');

  let db;
  try { db = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (_) {}
  if (!db || !Array.isArray(db.clubs)) {
    db = {clubs:european, matches:[], forecasts:[]};
  }
  db.matches = Array.isArray(db.matches) ? db.matches : [];
  db.forecasts = Array.isArray(db.forecasts) ? db.forecasts : [];

  for (const [name, competition, region] of spanish) {
    let club = db.clubs.find(item => normalize(item.name) === normalize(name));
    if (!club) {
      club = {
        name, country:'España', flag:name === 'FC Andorra' ? '🇦🇩' : '🇪🇸',
        elo:1500, competition, scope:'Nacional', region, group:'', season
      };
      db.clubs.push(club);
    } else {
      club.competition = competition;
      club.scope = 'Nacional';
      club.region = region;
      club.season = season;
      club.flag = club.flag || (name === 'FC Andorra' ? '🇦🇩' : '🇪🇸');
      club.country = club.country || 'España';
    }
  }

  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch (error) { console.warn('No se pudo actualizar el catálogo local:', error); }
})();
