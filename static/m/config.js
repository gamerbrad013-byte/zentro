// zentro: bare endpoint points to public bare-servers — vercel cant host /o/
self.__uv$config = {
    prefix: '/a/',
    bare: ['https://tomp.app/','https://g.holyubofficial.net/','https://holy-unblocker.titaniumnetwork.org/bare/'],
    encodeUrl:  Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: '/m/handler.js?v=5',
    bundle: '/m/bundle.js?v=5',
    config: '/m/config.js?v=5',
    sw: '/m/sw.js?v=5',
};
