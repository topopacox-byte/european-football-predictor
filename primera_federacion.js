/* European Football Predictor · Primera Federación 2026/27
   Se carga después de catalogo.js y antes de app.js.
   Añade 40 clubes sin borrar resultados, pronósticos ni ELO existentes. */
(function () {
  'use strict';
  const KEY = 'efp_local_v1';
  const SEASON = '2026/27';

  const teams = [
    // Grupo 1
    ['AD Mérida', 'Grupo 1', 'Extremadura'],
    ['Arenas Club', 'Grupo 1', 'País Vasco'],
    ["Athletic Club 'B'", 'Grupo 1', 'País Vasco'],
    ['Barakaldo CF', 'Grupo 1', 'País Vasco'],
    ['CD Coria', 'Grupo 1', 'Extremadura'],
    ['CD Extremadura', 'Grupo 1', 'Extremadura'],
    ['CD Lugo', 'Grupo 1', 'Galicia'],
    ['CD Mirandés', 'Grupo 1', 'Castilla y León'],
    ['CP Cacereño', 'Grupo 1', 'Extremadura'],
    ['CyD Leonesa', 'Grupo 1', 'Castilla y León'],
    ['Pontevedra CF', 'Grupo 1', 'Galicia'],
    ['Racing Club Ferrol', 'Grupo 1', 'Galicia'],
    ['RC Deportivo Fabril', 'Grupo 1', 'Galicia'],
    ['Real Avilés Industrial', 'Grupo 1', 'Asturias'],
    ['Real Unión Club', 'Grupo 1', 'País Vasco'],
    ['SD Ponferradina', 'Grupo 1', 'Castilla y León'],
    ['UD Logroñés', 'Grupo 1', 'La Rioja'],
    ['UD Ourense', 'Grupo 1', 'Galicia'],
    ['Unionistas de Salamanca CF', 'Grupo 1', 'Castilla y León'],
    ['Zamora CF', 'Grupo 1', 'Castilla y León'],

    // Grupo 2
    ['AD Alcorcón', 'Grupo 2', 'Comunidad de Madrid'],
    ['Águilas FC', 'Grupo 2', 'Región de Murcia'],
    ['Algeciras CF', 'Grupo 2', 'Andalucía'],
    ['Antequera CCF', 'Grupo 2', 'Andalucía'],
    ['Atlético Madrileño', 'Grupo 2', 'Comunidad de Madrid'],
    ['CD Teruel', 'Grupo 2', 'Aragón'],
    ['CE Europa', 'Grupo 2', 'Cataluña'],
    ['CF Rayo Majadahonda', 'Grupo 2', 'Comunidad de Madrid'],
    ['FC Cartagena', 'Grupo 2', 'Región de Murcia'],
    ['Gimnàstic de Tarragona', 'Grupo 2', 'Cataluña'],
    ['Hércules de Alicante CF', 'Grupo 2', 'Comunidad Valenciana'],
    ['Juventud de Torremolinos CF', 'Grupo 2', 'Andalucía'],
    ['Real Jaén CF', 'Grupo 2', 'Andalucía'],
    ['Real Madrid Castilla', 'Grupo 2', 'Comunidad de Madrid'],
    ['Real Murcia CF', 'Grupo 2', 'Región de Murcia'],
    ['Real Zaragoza', 'Grupo 2', 'Aragón'],
    ['SD Huesca', 'Grupo 2', 'Aragón'],
    ['UD Ibiza', 'Grupo 2', 'Islas Baleares'],
    ['UE Sant Andreu', 'Grupo 2', 'Cataluña'],
    ["Villarreal CF 'B'", 'Grupo 2', 'Comunidad Valenciana']
  ];

  const normalize = value => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  let db;
  try {
    db = JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch (error) {
    console.error('No se pudo leer la base local:', error);
    return;
  }

  if (!db || !Array.isArray(db.clubs)) {
    console.error('No se encontró la base local de clubes. No se han modificado datos.');
    return;
  }

  db.matches = Array.isArray(db.matches) ? db.matches : [];
  db.forecasts = Array.isArray(db.forecasts) ? db.forecasts : [];

  let added = 0;
  let updated = 0;

  for (const [name, group, region] of teams) {
    const club = db.clubs.find(item => normalize(item.name) === normalize(name));

    if (club) {
      club.competition = 'Primera Federación';
      club.scope = 'Nacional';
      club.region = region;
      club.group = group;
      club.season = SEASON;
      club.country = club.country || 'España';
      club.flag = club.flag || '🇪🇸';
      updated++;
    } else {
      db.clubs.push({
        name,
        country: 'España',
        flag: '🇪🇸',
        elo: 1500,
        competition: 'Primera Federación',
        scope: 'Nacional',
        region,
        group,
        season: SEASON
      });
      added++;
    }
  }

  try {
    localStorage.setItem(KEY, JSON.stringify(db));
    console.info('Primera Federación 2026/27: ' + added + ' clubes añadidos; ' + updated + ' actualizados.');
  } catch (error) {
    console.error('No se pudo guardar el catálogo:', error);
  }
})();
