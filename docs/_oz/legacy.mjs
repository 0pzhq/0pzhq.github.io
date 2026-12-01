// An already-open, pre-060 website can finish ENTER OZ across the clean migration.
try { if (window.ozInitialOffer) sessionStorage.setItem("oz.host.migrationOffer",JSON.stringify(window.ozInitialOffer)); } catch {}
location.replace(location.href);
