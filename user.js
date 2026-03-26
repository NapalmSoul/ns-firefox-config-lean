// =============================================================================
// user.js - Firefox Performance Tweaks (lean version)
// Safe for default users - no privacy hardening, no feature removal
// =============================================================================

// -----------------------------------------------------------------------------
// UI
// -----------------------------------------------------------------------------
user_pref("browser.uidensity", 1);                        // Compact UI, more page space

// -----------------------------------------------------------------------------
// RENDERING & PAINT - start drawing immediately, progressive load
// -----------------------------------------------------------------------------
user_pref("nglayout.initialpaint.delay", 0);              // Paint instantly, don't wait
user_pref("nglayout.initialpaint.delay_in_oopif", 0);     // Same for embedded iframes
user_pref("content.notify.interval", 849999);             // Layout update interval
user_pref("content.notify.backoffcount", 5);              // Backoff count
user_pref("content.interrupt.parsing", true);             // Allow UI to interrupt parser

// -----------------------------------------------------------------------------
// GPU / WEBRENDER - full hardware acceleration + shader caching
// -----------------------------------------------------------------------------
user_pref("gfx.webrender.all", true);
user_pref("gfx.webrender.compositor", true);
user_pref("gfx.webrender.compositor.force-enabled", true);
user_pref("gfx.webrender.precache-shaders", true);        // Precache GPU shaders
user_pref("gfx.webrender.program-binary-disk", true);     // Store compiled shaders to disk

// -----------------------------------------------------------------------------
// NETWORK - HTTP/3, connection tuning, keepalive
// -----------------------------------------------------------------------------
user_pref("network.http.http3.enable", true);             // HTTP/3 over QUIC
user_pref("network.http.http3.enable_0rtt", true);        // Zero RTT resumption
user_pref("network.http.max-connections", 900);
user_pref("network.http.max-persistent-connections-per-server", 10);
user_pref("network.http.max-persistent-connections-per-proxy", 20);
user_pref("network.http.tcp_keepalive.long_lived_time", 600);
user_pref("network.http.tcp_keepalive.short_lived_time", 60);

// -----------------------------------------------------------------------------
// CACHE - the main fix for media streaming issues and other site-loading performance
// -----------------------------------------------------------------------------
user_pref("browser.cache.disk.smart_size.enabled", false);
user_pref("browser.cache.disk.capacity", 1048576);        // 1GiB disk cache
user_pref("browser.cache.disk.max_entry_size", 102400);   // 100MiB max single file
user_pref("browser.cache.disk.content_type_media_limit", 102400); // 100MiB (default 50KiB!)
user_pref("browser.cache.disk.preload_chunk_count", 16);  // Read-ahead chunks
user_pref("browser.cache.disk.metadata_memory_limit", 32768); // 32MiB cache index in RAM
user_pref("browser.cache.memory.capacity", 524288);       // 512MiB memory cache
user_pref("browser.cache.memory.max_entry_size", 10240);  // 10MiB max single entry

// -----------------------------------------------------------------------------
// PROCESS COUNT - parallelism without IPC overhead
// -----------------------------------------------------------------------------
user_pref("dom.ipc.processCount", 8);
user_pref("dom.ipc.processCount.webIsolated", 4);
user_pref("dom.ipc.processCount.file", 1);
user_pref("dom.ipc.processCount.privilegedabout", 3);
user_pref("dom.ipc.processCount.privilegedmozilla", 1);
user_pref("dom.ipc.multiOptOut", -1);
