/**
 * Images préparées sur Dreamina, à importer dans l'atelier des planches
 * (bouton « Importer les images préparées », gratuit).
 * Par histoire : clé de la planche ou de la fiche → adresse de l'image.
 * Une image déjà importée (même adresse) n'est pas importée deux fois.
 */
export const PLANCHES_PREPAREES: Record<string, Record<string, string>> = {
  // Le Chat botté : dessiné sur Dreamina (Seedream 5.5) le 22 déc. 2026, 0 crédit. Fiches d'abord, puis couverture et pages.
  "maitresse-chat-botte": {
    "fiche:enfant": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/3bc2b4b02894488bb6217fc4a1705bca~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=pWvzbkxK7lqwx1oS%2BsVbsBlpwxs%3D",
    "fiche:Doudou": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/5b7eb8f1494043c691025fb46a2e0cd4~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=6iFB9C7BZ4NkqifsivnXeOgw4EQ%3D",
    "fiche:Chat": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/9edb6ee885014eb29551f32af880e956~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=mY11ktQ4iIWySz8L2ljBiKUMhDs%3D",
    "fiche:Carabas": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/65c687d0afbd403fb2c7e95bae3e5847~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=gXeJKuZHVia%2FHiJNKIom58AOorU%3D",
    "fiche:Roi": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/0a03db0925c94381bf079fc10b0fbf63~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=Bdyvk8bUta227pE7sIFb7scN1UU%3D",
    "fiche:Ogre": "https://p19-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/8261f9bbbe404785b29a94a0a457caa8~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=LxXTpxtMqhRmsequtPPRZ5WEwaU%3D",
    "couverture": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/208b820c4d7c4df58577a588ebc6b004~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=BV1Rf7nrtVE9MS2Tcol9zDl8y08%3D",
    "p1:homme": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/b16a1b03c2bc4c658120ad85bba8bdf3~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=3QHG%2FcLVJ%2FvQkOWXhZ800263JHs%3D",
    "p1:femme": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/4688abab33b84481a66f79a50b8b7cb3~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=MoJPcutWSadezwQk7NW8UV7ToR4%3D",
    "p2": "https://p19-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/429ceb553faf406083ccde71fe681ae9~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=zOumfafqHXYm7K8EPOFTjLyQdJk%3D",
    "p3": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/381045d382574fcb9f5364ac29bd86c4~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=R3Bk7CEvIB9uNO4iJO4R%2FL%2BAdJg%3D",
    "p4": "https://p19-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/cd1fe2029eec4b2aa48a19c6fd7e505c~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=YEwfMBaI9kazsA%2FOa1hU%2BdWA%2FzQ%3D",
    "p5": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/3c2948246cc24f9180f5b3e813d8a2f8~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=huBSphAADUt5iHXGns6NTy4hYXw%3D",
    "p6": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/2b6ef6d21ccb491db640a28a1ca9169c~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=ZqKVg6KeZEPDVTd3mbaIva96wEE%3D",
    "p7": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/b676c5bf89f34e04af7ffb0972bb41d9~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=n3YJE08y3bsPurbZi3fBjNqVdm8%3D",
    "p8": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/4b4a0414883a4f0fbdb90fd39934ab71~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=qfHpsUTz%2BEiLGRcVE8bOACRY9k4%3D",
    "p9": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/19f8af4b30814d81bd5211b611be8c11~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=sIfDQFuZiscQk9TLo1GdorZd5qQ%3D",
    "p10": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/c09f44b8a06544c49acdcca3ea46bd8d~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=PuSuM0EPCjXL7fput9lIiM4TpS8%3D",
    "p11:homme": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/c82328382bd4455e819b4378eb5f0f99~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=PjreO4k%2FcPbGqQHGl51Hk5ZMHAg%3D",
    "p11:femme": "https://p16-dreamina-sign-sg.ibyteimg.com/tos-alisg-i-wopfjsm1ax-sg/779663db49264171955fc9cc22b82f18~tplv-wopfjsm1ax-aigc_resize:0:0.png?attname=image.png&lk3s=fe9161e7&x-expires=1800144000&x-signature=wqsgtrgAcR64ovfT534RvKSuSLg%3D",
  },
};
