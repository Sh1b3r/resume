/**
 * Global Solar Day/Night Detector (Zero API, Zero Permissions)
 * Computes real astronomical sunrise & sunset for the visitor's timezone & season
 * using the NOAA solar position equations.
 */
(function (global) {
  // Representative coordinates [lat, lon] for major IANA timezones worldwide
  var TZ_COORDS = {
    // Ukraine & Eastern Europe
    "Europe/Kyiv": [49.8, 28.5],
    "Europe/Kiev": [49.8, 28.5],
    "Europe/Uzhgorod": [48.6, 22.3],
    "Europe/Zaporozhye": [47.8, 35.1],
    "Europe/Warsaw": [52.2, 21.0],
    "Europe/Prague": [50.1, 14.4],
    "Europe/Budapest": [47.5, 19.0],
    "Europe/Bucharest": [44.4, 26.1],
    "Europe/Sofia": [42.7, 23.3],
    "Europe/Chisinau": [47.0, 28.9],
    "Europe/Vilnius": [54.7, 25.3],
    "Europe/Riga": [56.9, 24.1],
    "Europe/Tallinn": [59.4, 24.7],
    "Europe/Helsinki": [60.2, 24.9],
    "Europe/Minsk": [53.9, 27.6],
    "Europe/Moscow": [55.8, 37.6],
    "Europe/Istanbul": [41.0, 29.0],
    "Europe/Athens": [38.0, 23.7],
    // Western, Central & Northern Europe
    "Europe/London": [51.5, -0.1],
    "Europe/Dublin": [53.3, -6.3],
    "Europe/Lisbon": [38.7, -9.1],
    "Europe/Madrid": [40.4, -3.7],
    "Europe/Paris": [48.9, 2.3],
    "Europe/Brussels": [50.8, 4.4],
    "Europe/Amsterdam": [52.4, 4.9],
    "Europe/Berlin": [52.5, 13.4],
    "Europe/Vienna": [48.2, 16.4],
    "Europe/Zurich": [47.4, 8.5],
    "Europe/Rome": [41.9, 12.5],
    "Europe/Stockholm": [59.3, 18.1],
    "Europe/Oslo": [59.9, 10.8],
    "Europe/Copenhagen": [55.7, 12.6],
    "Atlantic/Reykjavik": [64.1, -21.9],
    // Americas
    "America/New_York": [40.7, -74.0],
    "America/Toronto": [43.7, -79.4],
    "America/Chicago": [41.9, -87.6],
    "America/Denver": [39.7, -105.0],
    "America/Phoenix": [33.4, -112.1],
    "America/Los_Angeles": [34.1, -118.2],
    "America/Vancouver": [49.3, -123.1],
    "America/Anchorage": [61.2, -149.9],
    "Pacific/Honolulu": [21.3, -157.8],
    "America/Mexico_City": [19.4, -99.1],
    "America/Bogota": [4.7, -74.1],
    "America/Lima": [-12.0, -77.0],
    "America/Santiago": [-33.4, -70.6],
    "America/Argentina/Buenos_Aires": [-34.6, -58.4],
    "America/Sao_Paulo": [-23.6, -46.6],
    // Asia & Middle East
    "Asia/Jerusalem": [31.8, 35.2],
    "Asia/Riyadh": [24.7, 46.7],
    "Asia/Dubai": [25.2, 55.3],
    "Asia/Tbilisi": [41.7, 44.8],
    "Asia/Yerevan": [40.2, 44.5],
    "Asia/Baku": [40.4, 49.9],
    "Asia/Almaty": [43.2, 76.9],
    "Asia/Tashkent": [41.3, 69.2],
    "Asia/Karachi": [24.9, 67.0],
    "Asia/Kolkata": [22.6, 88.4],
    "Asia/Bangkok": [13.8, 100.5],
    "Asia/Singapore": [1.3, 103.8],
    "Asia/Jakarta": [-6.2, 106.8],
    "Asia/Hong_Kong": [22.3, 114.2],
    "Asia/Shanghai": [31.2, 121.5],
    "Asia/Taipei": [25.0, 121.5],
    "Asia/Seoul": [37.6, 127.0],
    "Asia/Tokyo": [35.7, 139.7],
    "Asia/Manila": [14.6, 121.0],
    // Oceania
    "Australia/Perth": [-31.9, 115.9],
    "Australia/Adelaide": [-34.9, 138.6],
    "Australia/Brisbane": [-27.5, 153.0],
    "Australia/Sydney": [-33.9, 151.2],
    "Australia/Melbourne": [-37.8, 145.0],
    "Pacific/Auckland": [-36.8, 174.8],
    // Africa
    "Africa/Cairo": [30.0, 31.2],
    "Africa/Casablanca": [33.6, -7.6],
    "Africa/Lagos": [6.5, 3.4],
    "Africa/Nairobi": [-1.3, 36.8],
    "Africa/Johannesburg": [-26.2, 28.0],
  };

  function getCoordsFromTimezone() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && TZ_COORDS[tz]) return TZ_COORDS[tz];
    } catch (_) {
      // Fallback below
    }
    return null;
  }

  function isDaylightAt(date, coords) {
    var nowMin = date.getHours() * 60 + date.getMinutes();

    if (!coords) {
      // Fallback for unlisted timezones: visitor's own local 06:00–18:00
      return nowMin >= 360 && nowMin < 1080;
    }

    var lat = coords[0];
    var lon = coords[1];
    var rad = Math.PI / 180;

    var start = new Date(date.getFullYear(), 0, 0);
    var dayOfYear = Math.floor((date - start) / 86400000);

    var gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);
    var decl =
      0.006918 -
      0.399912 * Math.cos(gamma) +
      0.070257 * Math.sin(gamma) -
      0.006758 * Math.cos(2 * gamma) +
      0.000907 * Math.sin(2 * gamma) -
      0.002697 * Math.cos(3 * gamma) +
      0.00148 * Math.sin(3 * gamma);

    var eqTime =
      229.18 *
      (0.000075 +
        0.001868 * Math.cos(gamma) -
        0.032077 * Math.sin(gamma) -
        0.014615 * Math.cos(2 * gamma) -
        0.040849 * Math.sin(2 * gamma));

    // Official sunrise/sunset zenith (90.833° accounts for atmospheric refraction)
    var zenith = 90.833 * rad;
    var cosH =
      Math.cos(zenith) / (Math.cos(lat * rad) * Math.cos(decl)) -
      Math.tan(lat * rad) * Math.tan(decl);

    if (cosH > 1) return false; // Polar night
    if (cosH < -1) return true; // Midnight sun

    var haDeg = Math.acos(cosH) / rad;
    var tzOffsetMin = -date.getTimezoneOffset();
    var solarNoonMin = 720 - 4 * lon - eqTime + tzOffsetMin;

    var sunriseMin = solarNoonMin - haDeg * 4;
    var sunsetMin = solarNoonMin + haDeg * 4;

    return nowMin >= sunriseMin && nowMin < sunsetMin;
  }

  function isCurrentlyDaylight(date) {
    return isDaylightAt(date || new Date(), getCoordsFromTimezone());
  }

  global.SolarTheme = {
    isCurrentlyDaylight: isCurrentlyDaylight,
    isDaylightAt: isDaylightAt,
    getCoordsFromTimezone: getCoordsFromTimezone,
  };

  // Apply theme class to <body> and sync browser chrome theme-color before first paint
  if (typeof document !== "undefined" && document.body) {
    var isDay = isCurrentlyDaylight(new Date());
    document.body.classList.remove("theme-light", "theme-dark");
    document.body.classList.add(isDay ? "theme-light" : "theme-dark");
    var metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", isDay ? "#FAF3EA" : "#0E131A");
  }
})(typeof window !== "undefined" ? window : globalThis);
