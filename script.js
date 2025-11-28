TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "class": "PhotoAlbum",
  "label": "Photo Album cover windows",
  "playList": {
   "class": "PhotoPlayList",
   "id": "album_DDEA378B_CA53_3A2E_41D2_1DC9714A670E_AlbumPlayList",
   "items": [
    {
     "class": "PhotoPlayListItem",
     "camera": {
      "easing": "linear",
      "scaleMode": "fit_outside",
      "targetPosition": {
       "class": "PhotoCameraPosition",
       "x": "0.72",
       "y": "0.26",
       "zoomFactor": 1.1
      },
      "class": "MovementPhotoCamera",
      "duration": 5000,
      "initialPosition": {
       "class": "PhotoCameraPosition",
       "x": "0.50",
       "y": "0.50",
       "zoomFactor": 1
      }
     },
     "media": {
      "duration": 5000,
      "class": "Photo",
      "label": "cover windows",
      "thumbnailUrl": "media/album_DDEA378B_CA53_3A2E_41D2_1DC9714A670E_0_t.jpg",
      "width": 1920,
      "id": "album_DDEA378B_CA53_3A2E_41D2_1DC9714A670E_0",
      "height": 1080,
      "image": {
       "class": "ImageResource",
       "levels": [
        {
         "url": "media/album_DDEA378B_CA53_3A2E_41D2_1DC9714A670E_0.jpg",
         "class": "ImageResourceLevel"
        }
       ]
      }
     }
    }
   ]
  },
  "id": "album_DDEA378B_CA53_3A2E_41D2_1DC9714A670E",
  "thumbnailUrl": "media/album_DDEA378B_CA53_3A2E_41D2_1DC9714A670E_t.png"
 },
 {
  "viewerArea": "this.MainViewer",
  "class": "PhotoAlbumPlayer",
  "buttonPause": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "toggle",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C7_B9851D2BBED4_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C7_B9851D2BBED4.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41C7_B9851D2BBED4",
   "data": {
    "name": "Button6565"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "id": "MainViewerPhotoAlbumPlayer",
  "buttonRestart": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41D6_4079C1212818_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41D6_4079C1212818_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41D6_4079C1212818.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41D6_4079C1212818",
   "data": {
    "name": "Button6560"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  }
 },
 "this.album_DDEA378B_CA53_3A2E_41D2_1DC9714A670E_0",
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "id": "overlay_D8394074_C9B1_F6F9_41E5_3DF30866DA14",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.05,
        "yaw": 11.93,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 60,
           "class": "ImageResourceLevel",
           "width": 116,
           "url": "media/panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -22.67
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 11.93,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.05,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 121,
           "class": "ImageResourceLevel",
           "width": 233,
           "url": "media/panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -22.67
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 26); this.MainViewerVideoPlayer.play()"
       }
      ],
      "id": "overlay_DAB52D64_C9B1_0E1A_41B5_1B30B2322656",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 15.57,
        "yaw": -1.13,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 125,
           "class": "ImageResourceLevel",
           "width": 139,
           "url": "media/panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -0.69
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "items": [
       {
        "yaw": -1.13,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 15.57,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 251,
           "class": "ImageResourceLevel",
           "width": 278,
           "url": "media/panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -0.69
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884",
  "pitch": 0,
  "hfovMax": 144,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 112,
  "label": "01",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_t.jpg"
 },
 {
  "touchControlMode": "drag_acceleration",
  "mouseControlMode": "drag_rotation",
  "buttonZoomOut": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41B2_8B164A9C987C_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41B2_8B164A9C987C_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41B2_8B164A9C987C.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41B2_8B164A9C987C",
   "data": {
    "name": "Button6559"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "buttonPause": "this.IconButton_52EFFDBA_5F1E_E744_41C7_B9851D2BBED4",
  "buttonPlayRight": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41D1_3BFDF2C580F9_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41D1_3BFDF2C580F9_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41D1_3BFDF2C580F9.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41D1_3BFDF2C580F9",
   "data": {
    "name": "Button6568"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "viewerArea": "this.MainViewer",
  "class": "PanoramaPlayer",
  "buttonMoveUp": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41BA_441B2FBE0236_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41BA_441B2FBE0236_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41BA_441B2FBE0236.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41BA_441B2FBE0236",
   "data": {
    "name": "Button6564"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "buttonMoveDown": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41CB_F6879A3461A0_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41CB_F6879A3461A0_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41CB_F6879A3461A0.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41CB_F6879A3461A0",
   "data": {
    "name": "Button6566"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "buttonMoveRight": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C6_388165D2943C_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C6_388165D2943C_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C6_388165D2943C.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41C6_388165D2943C",
   "data": {
    "name": "Button6567"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "preloadEnabled": false,
  "id": "MainViewerPanoramaPlayer",
  "buttonMoveLeft": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41B2_0F85303B4491_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41B2_0F85303B4491_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41B2_0F85303B4491.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41B2_0F85303B4491",
   "data": {
    "name": "Button6562"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "buttonZoomIn": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_4195_E83334EB0320_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_4195_E83334EB0320_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_4195_E83334EB0320.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_4195_E83334EB0320",
   "data": {
    "name": "Button6570"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "displayPlaybackBar": true,
  "buttonPlayLeft": {
   "verticalAlign": "middle",
   "borderSize": 0,
   "paddingRight": 0,
   "minWidth": 0,
   "mode": "push",
   "width": 40,
   "height": 40,
   "paddingTop": 0,
   "transparencyActive": true,
   "rollOverIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C8_0716A5EF571C_rollover.png",
   "borderRadius": 0,
   "class": "IconButton",
   "horizontalAlign": "center",
   "backgroundOpacity": 0,
   "shadow": false,
   "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C8_0716A5EF571C_pressed.png",
   "cursor": "hand",
   "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C8_0716A5EF571C.png",
   "id": "IconButton_52EFFDBA_5F1E_E744_41C8_0716A5EF571C",
   "data": {
    "name": "Button6561"
   },
   "paddingBottom": 0,
   "minHeight": 0,
   "paddingLeft": 0
  },
  "buttonRestart": "this.IconButton_52EFFDBA_5F1E_E744_41D6_4079C1212818",
  "gyroscopeVerticalDraggingEnabled": true
 },
 {
  "id": "panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 112,
   "yaw": 3.58,
   "pitch": -3.29
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "id": "overlay_D9E09F5B_C9B1_0A2E_41C9_6C36EA579BE5",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 8.78,
        "yaw": -3.56,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 96,
           "class": "ImageResourceLevel",
           "width": 100,
           "url": "media/panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -38.45
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -3.56,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.78,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 192,
           "class": "ImageResourceLevel",
           "width": 200,
           "url": "media/panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -38.45
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "id": "overlay_DB9198DD_C9B3_762B_41C2_536335DE4D6E",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 18.11,
        "yaw": 28.55,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 124,
           "class": "ImageResourceLevel",
           "width": 175,
           "url": "media/panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -22.98
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 28.55,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 18.11,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 248,
           "class": "ImageResourceLevel",
           "width": 351,
           "url": "media/panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -22.98
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041",
  "pitch": 0,
  "hfovMax": 200,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "02",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_t.jpg"
 },
 {
  "id": "panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_camera",
  "initialSequence": {
   "movements": [],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 120,
   "yaw": 1.81,
   "pitch": -2.58
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "id": "overlay_DA6B49D4_C9B0_F63A_41E3_5A486A10CD73",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 14.11,
        "yaw": -92.2,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 132,
           "class": "ImageResourceLevel",
           "width": 136,
           "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -22.92
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -92.2,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 14.11,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 264,
           "class": "ImageResourceLevel",
           "width": 273,
           "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -22.92
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "id": "overlay_DB839129_C9B3_366A_41C2_4CD775BE1CED",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 14.54,
        "yaw": -55.14,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 148,
           "class": "ImageResourceLevel",
           "width": 134,
           "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -15.26
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -55.14,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 14.54,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 296,
           "class": "ImageResourceLevel",
           "width": 269,
           "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -15.26
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 9)"
       }
      ],
      "id": "overlay_D40DB441_CA53_3E1A_41E5_85C04984E645",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 14.93,
        "yaw": 78.47,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 103,
           "class": "ImageResourceLevel",
           "width": 200,
           "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -48.51
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 78.47,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 14.93,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 209,
           "class": "ImageResourceLevel",
           "width": 402,
           "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -48.51
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "id": "overlay_D44B940E_CA50_FE26_41D1_FCAB14080761",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.2,
        "yaw": -156.97,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 98,
           "class": "ImageResourceLevel",
           "width": 200,
           "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_0_HS_3_0_0_map.gif"
          }
         ]
        },
        "pitch": -53.96
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -156.97,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.2,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 197,
           "class": "ImageResourceLevel",
           "width": 401,
           "url": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -53.96
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "03",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_t.jpg"
 },
 {
  "id": "panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": -65.39,
   "pitch": -2.11
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "id": "overlay_E9F3F4FD_CAB3_7FEA_41DB_E02CA4BE4E33",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 17.25,
        "yaw": 146.59,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 157,
           "class": "ImageResourceLevel",
           "width": 157,
           "url": "media/panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -11.24
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 146.59,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 17.25,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 314,
           "class": "ImageResourceLevel",
           "width": 314,
           "url": "media/panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -11.24
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "03-2",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E_t.jpg"
 },
 {
  "id": "panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 27); this.MainViewerVideoPlayer.play()"
       }
      ],
      "id": "overlay_D59DAA4A_CAB3_0A2E_41E6_1E95957B6E93",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 11.52,
        "yaw": -33.41,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 103,
           "class": "ImageResourceLevel",
           "width": 110,
           "url": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": 20.66
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "items": [
       {
        "yaw": -33.41,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 11.52,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 206,
           "class": "ImageResourceLevel",
           "width": 220,
           "url": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_0_HS_0_0.png"
          }
         ]
        },
        "pitch": 20.66
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "id": "overlay_E8BA8B72_CAB1_0AFE_41DC_D18AEA267E3C",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 10.3,
        "yaw": 45.22,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 87,
           "class": "ImageResourceLevel",
           "width": 92,
           "url": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -0.82
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 45.22,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.3,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 175,
           "class": "ImageResourceLevel",
           "width": 184,
           "url": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -0.82
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "id": "overlay_EF79832A_CAB1_1A69_41D4_98E1E1CB57C9",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 8.79,
        "yaw": 110.03,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 78,
           "class": "ImageResourceLevel",
           "width": 78,
           "url": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": 0.19
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 110.03,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.79,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 157,
           "class": "ImageResourceLevel",
           "width": 157,
           "url": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_0_HS_2_0.png"
          }
         ]
        },
        "pitch": 0.19
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 50,
  "label": "04",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_t.jpg"
 },
 {
  "id": "panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 7)"
       }
      ],
      "id": "overlay_E87BD93D_CABF_366A_41C3_C44D5DC0F880",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 11.79,
        "yaw": -65.07,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 107,
           "class": "ImageResourceLevel",
           "width": 105,
           "url": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -3.45
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -65.07,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 11.79,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 215,
           "class": "ImageResourceLevel",
           "width": 211,
           "url": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -3.45
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "id": "overlay_EBEAD9A9_CAB1_166B_41DE_E123B240D04C",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.78,
        "yaw": 136.92,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 121,
           "class": "ImageResourceLevel",
           "width": 123,
           "url": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -3.96
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 136.92,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.78,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 242,
           "class": "ImageResourceLevel",
           "width": 246,
           "url": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -3.96
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "id": "overlay_E94C404E_CAB7_1629_41DF_D3E05E924C5F",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.24,
        "yaw": 80.01,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 47,
           "class": "ImageResourceLevel",
           "width": 121,
           "url": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -12.37
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 80.01,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.24,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 94,
           "class": "ImageResourceLevel",
           "width": 242,
           "url": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -12.37
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "05",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_t.jpg"
 },
 {
  "id": "panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": -14.9,
   "pitch": -0.56
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "id": "overlay_E8713662_CAB1_7A1E_41DB_46FEE992249A",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 16.99,
        "yaw": -119.2,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 150,
           "class": "ImageResourceLevel",
           "width": 152,
           "url": "media/panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -6.09
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -119.2,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 16.99,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 300,
           "class": "ImageResourceLevel",
           "width": 305,
           "url": "media/panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -6.09
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "06",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415_t.jpg"
 },
 {
  "id": "panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 12)"
       }
      ],
      "id": "overlay_EC484340_CAB3_1A1A_41B8_80E0CADED668",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 7.68,
        "yaw": 35.88,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 84,
           "class": "ImageResourceLevel",
           "width": 68,
           "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -3.16
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 35.88,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.68,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 168,
           "class": "ImageResourceLevel",
           "width": 137,
           "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -3.16
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "id": "overlay_E8DBB140_CAB1_F61A_41E2_6C072E84A04E",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 7.88,
        "yaw": 36,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 73,
           "class": "ImageResourceLevel",
           "width": 71,
           "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -7.3
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 36,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.88,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 146,
           "class": "ImageResourceLevel",
           "width": 142,
           "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -7.3
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 9)"
       }
      ],
      "id": "overlay_E91E321E_CAAF_3A26_41E9_24EE026CFD1E",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 21.05,
        "yaw": 173.72,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 196,
           "class": "ImageResourceLevel",
           "width": 200,
           "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": 24.42
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 173.72,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 21.05,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 404,
           "class": "ImageResourceLevel",
           "width": 413,
           "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_0_HS_2_0.png"
          }
         ]
        },
        "pitch": 24.42
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "id": "overlay_E962C64F_CAAF_1A26_41E4_1BB07A83D088",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.63,
        "yaw": 158.02,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 87,
           "class": "ImageResourceLevel",
           "width": 136,
           "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_0_HS_3_0_0_map.gif"
          }
         ]
        },
        "pitch": -34.5
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 158.02,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.63,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 175,
           "class": "ImageResourceLevel",
           "width": 273,
           "url": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -34.5
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "07",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_t.jpg"
 },
 {
  "id": "panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": -169.97,
   "pitch": -0.15
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 10)"
       }
      ],
      "id": "overlay_E03BD9D8_CAD1_162A_41BC_1CA6DCB657FB",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 16.3,
        "yaw": -35.18,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 67,
           "class": "ImageResourceLevel",
           "width": 145,
           "url": "media/panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -2.45
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -35.18,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 16.3,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 291,
           "url": "media/panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -2.45
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "id": "overlay_EDD55122_CAD1_1619_41DE_7614C942BC1D",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 9.36,
        "yaw": 23.65,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 119,
           "class": "ImageResourceLevel",
           "width": 187,
           "url": "media/panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -63.43
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 23.65,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 9.36,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 239,
           "class": "ImageResourceLevel",
           "width": 374,
           "url": "media/panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -63.43
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "08",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_t.jpg"
 },
 {
  "id": "panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": -31.03,
   "pitch": -4.84
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 12)"
       }
      ],
      "id": "overlay_E00A467F_CAD1_3AE7_41CB_F1B7A9EFAA0A",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.9,
        "yaw": 90.82,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 67,
           "class": "ImageResourceLevel",
           "width": 134,
           "url": "media/panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -22.8
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 90.82,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.9,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 269,
           "url": "media/panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -22.8
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 11)"
       }
      ],
      "id": "overlay_EED86635_CAD3_1A7A_41CC_351DAE150DC5",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.61,
        "yaw": -84.42,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 67,
           "class": "ImageResourceLevel",
           "width": 145,
           "url": "media/panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -39.38
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -84.42,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.61,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 291,
           "url": "media/panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -39.38
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "09",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_t.jpg"
 },
 {
  "id": "panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 26); this.MainViewerVideoPlayer.play(); this.mainPlayList.set('selectedIndex', 26); this.MainViewerVideoPlayer.play()"
       }
      ],
      "id": "overlay_ECAD34A3_CAD3_1E1E_41C8_7716EE05E803",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 9.32,
        "yaw": 39.82,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 139,
           "class": "ImageResourceLevel",
           "width": 143,
           "url": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": 54.58
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "items": [
       {
        "yaw": 39.82,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 9.32,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 278,
           "class": "ImageResourceLevel",
           "width": 287,
           "url": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_0_HS_0_0.png"
          }
         ]
        },
        "pitch": 54.58
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 10)"
       }
      ],
      "id": "overlay_E19ECA0D_CAF1_0A2A_41B0_DDAB8BE28A81",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 16.81,
        "yaw": 156.35,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 103,
           "class": "ImageResourceLevel",
           "width": 200,
           "url": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -41.73
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 156.35,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 16.81,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 209,
           "class": "ImageResourceLevel",
           "width": 402,
           "url": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -41.73
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 14)"
       }
      ],
      "id": "overlay_E35A6FAB_CAF3_0A6E_41DC_C293494D9CAA",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 9.25,
        "yaw": -91.66,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 76,
           "class": "ImageResourceLevel",
           "width": 83,
           "url": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -8.73
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -91.66,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 9.25,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 152,
           "class": "ImageResourceLevel",
           "width": 167,
           "url": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -8.73
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "09-2",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_t.jpg"
 },
 {
  "id": "panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": -29.12,
   "pitch": -1.63
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 13)"
       }
      ],
      "id": "overlay_E7D42129_CAF1_166B_41E7_B6FF728647BB",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 14.01,
        "yaw": -19.35,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 67,
           "class": "ImageResourceLevel",
           "width": 145,
           "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -30.84
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -19.35,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 14.01,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 291,
           "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -30.84
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 21)"
       }
      ],
      "id": "overlay_E1EE5476_CAF1_3EE6_41DC_FA59B5E5DDB7",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 8.95,
        "yaw": -150.15,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 86,
           "class": "ImageResourceLevel",
           "width": 79,
           "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": 1.24
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -150.15,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.95,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 173,
           "class": "ImageResourceLevel",
           "width": 159,
           "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_0_HS_1_0.png"
          }
         ]
        },
        "pitch": 1.24
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "id": "overlay_ECAB41DB_CAF1_162E_41D9_B320B33DFC1D",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 9.69,
        "yaw": -150.02,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 77,
           "class": "ImageResourceLevel",
           "width": 86,
           "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -3.53
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -150.02,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 9.69,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 155,
           "class": "ImageResourceLevel",
           "width": 173,
           "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -3.53
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 10)"
       }
      ],
      "id": "overlay_F0C480F8_CAAF_37EA_41BD_E4DB2BEF6E97",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.91,
        "yaw": 84.54,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 67,
           "class": "ImageResourceLevel",
           "width": 134,
           "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_0_HS_3_0_0_map.gif"
          }
         ]
        },
        "pitch": -31.09
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 84.54,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.91,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 269,
           "url": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -31.09
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "10",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_t.jpg"
 },
 {
  "id": "panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 15)"
       }
      ],
      "id": "overlay_EDC9D017_CAFF_F626_41E8_30C72A91A2DC",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.02,
        "yaw": 23.36,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 49,
           "class": "ImageResourceLevel",
           "width": 114,
           "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -20.29
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 23.36,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.02,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 98,
           "class": "ImageResourceLevel",
           "width": 228,
           "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -20.29
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 14)"
       }
      ],
      "id": "overlay_E696954C_CAF0_FE2A_41B4_BC5CD72D5DCF",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.72,
        "yaw": 94.21,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 114,
           "class": "ImageResourceLevel",
           "width": 114,
           "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -6.85
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 94.21,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.72,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 228,
           "class": "ImageResourceLevel",
           "width": 228,
           "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -6.85
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 16)"
       }
      ],
      "id": "overlay_E3683A40_CAF1_0A1A_41CE_8118C8A98A2D",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.96,
        "yaw": -15.2,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 116,
           "class": "ImageResourceLevel",
           "width": 116,
           "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -7.22
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -15.2,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.96,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 233,
           "class": "ImageResourceLevel",
           "width": 233,
           "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -7.22
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 21)"
       }
      ],
      "id": "overlay_E30C0AA7_CAF3_0A67_41CC_ECA9E66D01ED",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.62,
        "yaw": -130.85,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 63,
           "class": "ImageResourceLevel",
           "width": 128,
           "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_0_HS_3_0_0_map.gif"
          }
         ]
        },
        "pitch": -18.84
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -130.85,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.62,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 127,
           "class": "ImageResourceLevel",
           "width": 257,
           "url": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -18.84
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "11",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_t.jpg"
 },
 {
  "id": "panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 18)"
       }
      ],
      "id": "overlay_E55F2353_CAF1_1A3E_41E5_ADB91D3A73DC",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 9.42,
        "yaw": 115.72,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 85,
           "class": "ImageResourceLevel",
           "width": 85,
           "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -11.49
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 115.72,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 9.42,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 170,
           "class": "ImageResourceLevel",
           "width": 171,
           "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -11.49
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 11)"
       }
      ],
      "id": "overlay_E16693CD_CAF7_1A2B_41CB_DF370105E56A",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 10.75,
        "yaw": -92.17,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 101,
           "class": "ImageResourceLevel",
           "width": 97,
           "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -8.35
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -92.17,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.75,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 202,
           "class": "ImageResourceLevel",
           "width": 194,
           "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -8.35
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 15)"
       }
      ],
      "id": "overlay_E42F4C7F_CAF7_0EE6_41B7_D482181E063C",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 9.04,
        "yaw": -25.75,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 94,
           "class": "ImageResourceLevel",
           "width": 80,
           "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -2.2
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -25.75,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 9.04,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 188,
           "class": "ImageResourceLevel",
           "width": 161,
           "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -2.2
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 27); this.MainViewerVideoPlayer.play()"
       }
      ],
      "id": "overlay_FB872C09_CAF1_0E2A_4190_520E8CDD8C41",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 8.89,
        "yaw": -30.02,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 98,
           "class": "ImageResourceLevel",
           "width": 121,
           "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_0_HS_3_0_0_map.gif"
          }
         ]
        },
        "pitch": 49.05
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "items": [
       {
        "yaw": -30.02,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.89,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 197,
           "class": "ImageResourceLevel",
           "width": 242,
           "url": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_0_HS_3_0.png"
          }
         ]
        },
        "pitch": 49.05
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "11-2",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_t.jpg"
 },
 {
  "id": "panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 20)"
       }
      ],
      "id": "overlay_E471C693_CAF1_1A3E_41D6_7ACF40DECFB7",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 10.12,
        "yaw": -5.28,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 89,
           "class": "ImageResourceLevel",
           "width": 92,
           "url": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -10.74
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -5.28,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.12,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 179,
           "class": "ImageResourceLevel",
           "width": 184,
           "url": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -10.74
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 17)"
       }
      ],
      "id": "overlay_F8A48BF4_CAF3_09FA_41AA_E39FE831D6D8",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.32,
        "yaw": -19.72,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 103,
           "class": "ImageResourceLevel",
           "width": 112,
           "url": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -11.24
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -19.72,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.32,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 206,
           "class": "ImageResourceLevel",
           "width": 224,
           "url": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -11.24
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 13)"
       }
      ],
      "id": "overlay_E75F74D8_CAF3_FE2A_41CA_6AFE48465189",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 18.03,
        "yaw": 152.49,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 115,
           "class": "ImageResourceLevel",
           "width": 200,
           "url": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -37.94
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 152.49,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 18.03,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 236,
           "class": "ImageResourceLevel",
           "width": 408,
           "url": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -37.94
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "12",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_t.jpg"
 },
 {
  "id": "panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 13)"
       }
      ],
      "id": "overlay_E4723CEE_CAF1_0FE9_41B2_17E33BBECD31",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13,
        "yaw": 162.16,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 110,
           "class": "ImageResourceLevel",
           "width": 116,
           "url": "media/panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -5.84
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 162.16,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 220,
           "class": "ImageResourceLevel",
           "width": 233,
           "url": "media/panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -5.84
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 18)"
       }
      ],
      "id": "overlay_E42BE9CE_CAEF_3626_41BE_65690AC8DC0A",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.19,
        "yaw": 4.26,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 60,
           "class": "ImageResourceLevel",
           "width": 123,
           "url": "media/panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -17.15
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 4.26,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.19,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 121,
           "class": "ImageResourceLevel",
           "width": 246,
           "url": "media/panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -17.15
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "12-2",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_t.jpg"
 },
 {
  "id": "panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 18)"
       }
      ],
      "id": "overlay_F9AE816C_CAEF_16EA_41DF_717CAF42A44A",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.22,
        "yaw": -166.81,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 107,
           "class": "ImageResourceLevel",
           "width": 118,
           "url": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -6.72
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -166.81,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.22,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 215,
           "class": "ImageResourceLevel",
           "width": 237,
           "url": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -6.72
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 15)"
       }
      ],
      "id": "overlay_E5D21CE6_CAD1_0E19_41CC_02C8E5826BBF",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 10.99,
        "yaw": -34.79,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 103,
           "class": "ImageResourceLevel",
           "width": 98,
           "url": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -6.22
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -34.79,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.99,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 206,
           "class": "ImageResourceLevel",
           "width": 197,
           "url": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -6.22
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 19)"
       }
      ],
      "id": "overlay_FE332F5A_CAD1_0A2E_41DC_045A5F9099B6",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 16.67,
        "yaw": 42.04,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 89,
           "class": "ImageResourceLevel",
           "width": 174,
           "url": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -31.3
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 42.04,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 16.67,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 178,
           "class": "ImageResourceLevel",
           "width": 348,
           "url": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -31.3
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "13",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_t.jpg"
 },
 {
  "id": "panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 20)"
       }
      ],
      "id": "overlay_F9E7AEC3_CAD3_0A1E_41E2_18599A64D852",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.43,
        "yaw": 129.5,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 101,
           "class": "ImageResourceLevel",
           "width": 112,
           "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -8.35
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 129.5,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.43,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 202,
           "class": "ImageResourceLevel",
           "width": 224,
           "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -8.35
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 17)"
       }
      ],
      "id": "overlay_F960F075_CAD0_F6FB_41B5_8A2E3ED550D4",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 10.45,
        "yaw": -126.49,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 96,
           "class": "ImageResourceLevel",
           "width": 94,
           "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -8.1
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -126.49,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.45,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 193,
           "class": "ImageResourceLevel",
           "width": 188,
           "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -8.1
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 14)"
       }
      ],
      "id": "overlay_FF851D24_CAD1_0E19_41D4_B2AC45A7D349",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 10.18,
        "yaw": 90.97,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 89,
           "class": "ImageResourceLevel",
           "width": 92,
           "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -10.74
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 90.97,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.18,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 179,
           "class": "ImageResourceLevel",
           "width": 185,
           "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -10.74
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 16)"
       }
      ],
      "id": "overlay_FB0E415D_CAD1_162A_41E4_A0D02A411E33",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 10.96,
        "yaw": -94.8,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 101,
           "class": "ImageResourceLevel",
           "width": 99,
           "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_0_HS_3_0_0_map.gif"
          }
         ]
        },
        "pitch": -9.86
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -94.8,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.96,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 202,
           "class": "ImageResourceLevel",
           "width": 198,
           "url": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -9.86
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "13-2",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_t.jpg"
 },
 {
  "id": "panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 158.43,
   "pitch": 0.65
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 17)"
       }
      ],
      "id": "overlay_FDC5B6D5_CAD7_7A3A_41A2_18F32122A570",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 15.35,
        "yaw": 104.04,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 119,
           "class": "ImageResourceLevel",
           "width": 187,
           "url": "media/panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -42.83
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 104.04,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 15.35,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 239,
           "class": "ImageResourceLevel",
           "width": 374,
           "url": "media/panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -42.83
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "14",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0_t.jpg"
 },
 {
  "id": "panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 15)"
       }
      ],
      "id": "overlay_FD4B9A8F_CAD1_0A26_41CC_19FE976C1C3B",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 14.35,
        "yaw": -30.52,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 125,
           "class": "ImageResourceLevel",
           "width": 130,
           "url": "media/panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -9.99
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -30.52,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 14.35,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 251,
           "class": "ImageResourceLevel",
           "width": 260,
           "url": "media/panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -9.99
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 18)"
       }
      ],
      "id": "overlay_F63C02DA_CAD1_1A2E_41E6_A89C27F5660F",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 15.97,
        "yaw": 101.12,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 125,
           "class": "ImageResourceLevel",
           "width": 143,
           "url": "media/panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -6.72
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 101.12,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 15.97,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 251,
           "class": "ImageResourceLevel",
           "width": 287,
           "url": "media/panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -6.72
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "15",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_t.jpg"
 },
 {
  "id": "panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 63.3,
   "pitch": -1.69
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 22)"
       }
      ],
      "id": "overlay_F0B14FA9_CAD3_0A6B_41C4_FFEA18080748",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 17.24,
        "yaw": 54.26,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 136,
           "class": "ImageResourceLevel",
           "width": 154,
           "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -6.09
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 54.26,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 17.24,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 273,
           "class": "ImageResourceLevel",
           "width": 309,
           "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -6.09
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 25)"
       }
      ],
      "id": "overlay_FD9C22D6_CAD3_3A26_41C7_E33D2B13FC0B",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.52,
        "yaw": 112.42,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 114,
           "class": "ImageResourceLevel",
           "width": 112,
           "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -4.84
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 112.42,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.52,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 228,
           "class": "ImageResourceLevel",
           "width": 224,
           "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -4.84
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 13)"
       }
      ],
      "id": "overlay_FEF64415_CAD1_3E3A_4194_8827349EFC06",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.42,
        "yaw": -34.79,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 67,
           "class": "ImageResourceLevel",
           "width": 134,
           "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -27.07
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -34.79,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.42,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 269,
           "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -27.07
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "id": "overlay_FE0E6DED_CAD1_09EA_41E2_4F5B147B4221",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 15.4,
        "yaw": -155.68,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 138,
           "class": "ImageResourceLevel",
           "width": 138,
           "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_0_HS_3_0_0_map.gif"
          }
         ]
        },
        "pitch": -5.92
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -155.68,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 15.4,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 276,
           "class": "ImageResourceLevel",
           "width": 276,
           "url": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -5.92
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "16",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_t.jpg"
 },
 {
  "id": "panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 23)"
       }
      ],
      "id": "overlay_F7C82050_CADF_163A_41D7_67512C1B3B17",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.88,
        "yaw": 9.04,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 67,
           "class": "ImageResourceLevel",
           "width": 145,
           "url": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -37.87
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 9.04,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.88,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 291,
           "url": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -37.87
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 24)"
       }
      ],
      "id": "overlay_F4A9C0EA_CADF_37EE_41E5_36CE040E847F",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 14.49,
        "yaw": 49.62,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 116,
           "class": "ImageResourceLevel",
           "width": 130,
           "url": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": -5.97
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 49.62,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 14.49,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 233,
           "class": "ImageResourceLevel",
           "width": 260,
           "url": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -5.97
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 21)"
       }
      ],
      "id": "overlay_FC2EA874_CAD1_F6FA_41CC_81214D102CDD",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 12.05,
        "yaw": -166.43,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 96,
           "class": "ImageResourceLevel",
           "width": 107,
           "url": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "pitch": -2.58
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -166.43,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.05,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 193,
           "class": "ImageResourceLevel",
           "width": 215,
           "url": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -2.58
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "17",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_t.jpg"
 },
 {
  "id": "panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 31.36,
   "pitch": -0.67
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C7280819_C9B1_162A_41E6_6DB2F6628624_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C7280819_C9B1_162A_41E6_6DB2F6628624_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C7280819_C9B1_162A_41E6_6DB2F6628624.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 22)"
       }
      ],
      "id": "overlay_F27132D0_CAD3_1A3A_41C4_CD1356751326",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 13.59,
        "yaw": -134.66,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 67,
           "class": "ImageResourceLevel",
           "width": 145,
           "url": "media/panorama_C7280819_C9B1_162A_41E6_6DB2F6628624_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -33.6
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -134.66,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.59,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 291,
           "url": "media/panorama_C7280819_C9B1_162A_41E6_6DB2F6628624_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -33.6
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C7280819_C9B1_162A_41E6_6DB2F6628624",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "18",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C7280819_C9B1_162A_41E6_6DB2F6628624_t.jpg"
 },
 {
  "id": "panorama_C7280819_C9B1_162A_41E6_6DB2F6628624_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": -101.29,
   "pitch": -1.3
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 22)"
       }
      ],
      "id": "overlay_F152B33E_CAD3_FA66_41D2_734C373E748A",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 11.78,
        "yaw": -61.8,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 101,
           "class": "ImageResourceLevel",
           "width": 105,
           "url": "media/panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -3.83
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": -61.8,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 11.78,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 202,
           "class": "ImageResourceLevel",
           "width": 211,
           "url": "media/panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -3.83
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 26); this.MainViewerVideoPlayer.play()"
       }
      ],
      "id": "overlay_F38DB1AC_CAD3_366A_41DC_421674D207B4",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 8.55,
        "yaw": 54.64,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 123,
           "class": "ImageResourceLevel",
           "width": 139,
           "url": "media/panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "pitch": 56.71
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "items": [
       {
        "yaw": 54.64,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.55,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 246,
           "class": "ImageResourceLevel",
           "width": 278,
           "url": "media/panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_0_HS_1_0.png"
          }
         ]
        },
        "pitch": 56.71
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "19",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_t.jpg"
 },
 {
  "id": "panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "frames": [
   {
    "thumbnailUrl": "media/panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 21)"
       }
      ],
      "id": "overlay_F3939DEE_CAD1_09E6_41B9_1B21732DA3E2",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 10.52,
        "yaw": 75.49,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 89,
           "class": "ImageResourceLevel",
           "width": 94,
           "url": "media/panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -4.46
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "items": [
       {
        "yaw": 75.49,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.52,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 179,
           "class": "ImageResourceLevel",
           "width": 188,
           "url": "media/panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -4.46
       }
      ]
     }
    ]
   }
  ],
  "id": "panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B",
  "pitch": 0,
  "hfovMax": 150,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 1,
  "label": "20",
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B_t.jpg"
 },
 {
  "id": "panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 140,
   "yaw": 48.84,
   "pitch": -4.24
  }
 },
 {
  "thumbnailUrl": "media/video_D1B4AD6D_C9B1_0EEA_41DE_3C24A3F2264B_t.jpg",
  "class": "Video",
  "label": "helishot",
  "video": {
   "mp4Url": "media/video_D1B4AD6D_C9B1_0EEA_41DE_3C24A3F2264B.mp4",
   "class": "VideoResource",
   "width": 1080,
   "height": 1080
  },
  "width": 1080,
  "id": "video_D1B4AD6D_C9B1_0EEA_41DE_3C24A3F2264B",
  "loop": false,
  "height": 1080,
  "scaleMode": "fit_inside"
 },
 {
  "buttonPause": "this.IconButton_52EFFDBA_5F1E_E744_41C7_B9851D2BBED4",
  "displayPlaybackBar": true,
  "id": "MainViewerVideoPlayer",
  "viewerArea": "this.MainViewer",
  "class": "VideoPlayer",
  "buttonRestart": "this.IconButton_52EFFDBA_5F1E_E744_41D6_4079C1212818"
 },
 {
  "thumbnailUrl": "media/video_EE7100C1_CAB1_161A_41D8_38878BE3F3CA_t.jpg",
  "class": "Video",
  "label": "IMG_9972_hd",
  "video": {
   "mp4Url": "media/video_EE7100C1_CAB1_161A_41D8_38878BE3F3CA.mp4",
   "class": "VideoResource",
   "width": 1920,
   "height": 1080
  },
  "width": 1920,
  "id": "video_EE7100C1_CAB1_161A_41D8_38878BE3F3CA",
  "loop": false,
  "height": 1080,
  "scaleMode": "fit_inside"
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "class": "PhotoAlbumPlayListItem",
    "player": "this.MainViewerPhotoAlbumPlayer",
    "media": "this.album_DDEA378B_CA53_3A2E_41D2_1DC9714A670E",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C74E02E2_C9B1_3A1E_41B6_1699E01D7884_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C671C0E1_C9B3_361A_41D4_834C0BB81041_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C75B0CA7_C9B3_0E66_41E6_5AC1978E63D2_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_DBBCE5D9_C9B3_1E2B_41E8_7D797E6A658E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D88CEED7_C9B3_0A27_41E6_0DEB4611A8F4_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D8C79A94_C9B3_0A39_41D7_55F871114F01_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D8BAC640_C9B3_1A19_41DA_6F499E1DE415_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D9BDD22B_C9B3_3A6E_41D5_EDF535AA7839_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D8B65BEF_C9B3_09E7_41E0_1F216F0BEA02_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "media": "this.panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D990E4C1_C9B3_1E1A_41D8_76AA7ACCAAE2_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
    "media": "this.panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D8DF815E_C9B3_7626_41CC_A01EA134E4CF_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
    "media": "this.panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D9A03A5C_C9B3_0A2A_41E1_9A8F1C261DCD_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
    "media": "this.panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C67273FF_C9B3_19E6_41A9_F359F2111EA5_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
    "media": "this.panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C648DD2B_C9B3_0E6E_41E0_877EA7B328CF_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
    "media": "this.panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C70A9801_C9B3_361A_41E2_936A1331F0E3_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 17)",
    "media": "this.panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D9EAD12A_C9B3_166E_41D7_F0D027B725A8_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 17, 18)",
    "media": "this.panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D8978BE4_C9B3_0A1A_41E0_ACFFB4E16FD2_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 18, 19)",
    "media": "this.panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C62294BA_C9B0_FE6E_41E6_6AFE96AA05BF_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 19, 20)",
    "media": "this.panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C7131F54_C9B1_0A3A_41DD_0078D8B370D0_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 20, 21)",
    "media": "this.panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D9A77871_C9B1_16FA_41E3_4247E16CD162_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 21, 22)",
    "media": "this.panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D894D2C7_C9B1_3A27_41C6_D3E5DBC36A49_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 22, 23)",
    "media": "this.panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C7C57D8B_C9B1_0E2E_41E3_1CFFBE7C5DAD_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 23, 24)",
    "media": "this.panorama_C7280819_C9B1_162A_41E6_6DB2F6628624",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C7280819_C9B1_162A_41E6_6DB2F6628624_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 24, 25)",
    "media": "this.panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C7206279_C9B1_7AEA_41CD_754AB85C80A5_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 25, 26)",
    "media": "this.panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_D9726BA3_C9B1_0A1F_41DC_6CB8A177B25B_camera"
   },
   {
    "player": "this.MainViewerVideoPlayer",
    "media": "this.video_D1B4AD6D_C9B1_0EEA_41DE_3C24A3F2264B",
    "class": "VideoPlayListItem",
    "begin": "this.fixTogglePlayPauseButton(this.MainViewerVideoPlayer); this.setEndToItemIndex(this.mainPlayList, 26, 27)",
    "start": "this.MainViewerVideoPlayer.set('displayPlaybackBar', true); this.changeBackgroundWhilePlay(this.mainPlayList, 26, '#000000'); this.pauseGlobalAudiosWhilePlayItem(this.mainPlayList, 26, this.video_D1B4AD6D_C9B1_0EEA_41DE_3C24A3F2264B)"
   },
   {
    "begin": "this.fixTogglePlayPauseButton(this.MainViewerVideoPlayer); this.setEndToItemIndex(this.mainPlayList, 27, 0)",
    "media": "this.video_EE7100C1_CAB1_161A_41D8_38878BE3F3CA",
    "class": "VideoPlayListItem",
    "player": "this.MainViewerVideoPlayer",
    "end": "this.trigger('tourEnded')",
    "start": "this.MainViewerVideoPlayer.set('displayPlaybackBar', true); this.changeBackgroundWhilePlay(this.mainPlayList, 27, '#000000'); this.pauseGlobalAudiosWhilePlayItem(this.mainPlayList, 27, this.video_EE7100C1_CAB1_161A_41D8_38878BE3F3CA)"
   }
  ]
 },
 {
  "data": {
   "label": "Download Unlimited Royalty-Free Pianist Music"
  },
  "autoplay": true,
  "id": "audio_D363AB0E_CA57_0A29_41D0_099A54A3C305",
  "audio": {
   "mp3Url": "media/audio_D363AB0E_CA57_0A29_41D0_099A54A3C305.mp3",
   "class": "AudioResource",
   "oggUrl": "media/audio_D363AB0E_CA57_0A29_41D0_099A54A3C305.ogg"
  },
  "class": "MediaAudio"
 }
], "children": [
 {
  "toolTipTextShadowOpacity": 0,
  "toolTipBackgroundColor": "#F6F6F6",
  "toolTipShadowSpread": 0,
  "playbackBarProgressBackgroundColor": [
   "#222222",
   "#444444"
  ],
  "paddingRight": 0,
  "transitionDuration": 500,
  "playbackBarProgressBorderSize": 0,
  "progressRight": 10,
  "progressBorderRadius": 4,
  "borderRadius": 0,
  "toolTipShadowOpacity": 1,
  "playbackBarHeadShadow": true,
  "progressOpacity": 1,
  "playbackBarBorderSize": 2,
  "class": "ViewerArea",
  "playbackBarBackgroundOpacity": 1,
  "shadow": false,
  "toolTipDisplayTime": 600,
  "toolTipFontSize": 12,
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "playbackBarProgressBorderRadius": 0,
  "playbackBarBottom": 10,
  "progressBorderSize": 2,
  "playbackBarHeadShadowOpacity": 0.7,
  "progressBackgroundColorDirection": "vertical",
  "playbackBarHeadBorderSize": 0,
  "progressBorderColor": "#AAAAAA",
  "minHeight": 50,
  "playbackBarBorderRadius": 4,
  "playbackBarHeadBorderRadius": 0,
  "progressLeft": 10,
  "toolTipShadowVerticalLength": 0,
  "progressBarBackgroundColorDirection": "vertical",
  "toolTipBorderColor": "#767676",
  "paddingBottom": 0,
  "playbackBarHeight": 20,
  "toolTipShadowBlurRadius": 3,
  "playbackBarBackgroundColor": [
   "#EEEEEE",
   "#CCCCCC"
  ],
  "playbackBarProgressOpacity": 1,
  "playbackBarHeadBorderColor": "#000000",
  "toolTipFontStyle": "normal",
  "paddingLeft": 0,
  "toolTipTextShadowBlurRadius": 3,
  "progressBackgroundColor": [
   "#EEEEEE",
   "#CCCCCC"
  ],
  "playbackBarOpacity": 1,
  "toolTipTextShadowColor": "#000000",
  "progressBackgroundOpacity": 1,
  "playbackBarHeadShadowVerticalLength": 0,
  "toolTipFontFamily": "Arial",
  "minWidth": 100,
  "toolTipBorderSize": 1,
  "width": "100%",
  "toolTipPaddingBottom": 4,
  "progressBarOpacity": 1,
  "toolTipFontColor": "#606060",
  "height": "100%",
  "paddingTop": 0,
  "progressBarBorderRadius": 4,
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "playbackBarHeadWidth": 6,
  "playbackBarLeft": 0,
  "progressBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarHeadHeight": 30,
  "toolTipShadowHorizontalLength": 0,
  "playbackBarBackgroundColorDirection": "vertical",
  "toolTipPaddingRight": 6,
  "toolTipShadowColor": "#333333",
  "progressBarBorderColor": "#000000",
  "progressBottom": 1,
  "playbackBarHeadShadowColor": "#000000",
  "progressBarBackgroundColorRatios": [
   0,
   1
  ],
  "toolTipBorderRadius": 3,
  "progressHeight": 20,
  "playbackBarHeadOpacity": 1,
  "toolTipFontWeight": "normal",
  "top": 0,
  "playbackBarRight": 0,
  "playbackBarHeadShadowBlurRadius": 3,
  "transitionMode": "blending",
  "progressBarBackgroundColor": [
   "#222222",
   "#444444"
  ],
  "id": "MainViewer",
  "playbackBarProgressBackgroundColorRatios": [
   0,
   1
  ],
  "toolTipOpacity": 1,
  "progressBarBorderSize": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarProgressBorderColor": "#000000",
  "playbackBarHeadShadowHorizontalLength": 0,
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "toolTipPaddingTop": 4,
  "left": 0,
  "playbackBarBorderColor": "#AAAAAA",
  "borderSize": 0,
  "toolTipPaddingLeft": 6
 },
 {
  "children": [
   {
    "children": [
     "this.IconButton_52EFFDBA_5F1E_E744_41B2_8B164A9C987C",
     "this.IconButton_52EFFDBA_5F1E_E744_41D6_4079C1212818",
     "this.IconButton_52EFFDBA_5F1E_E744_41C8_0716A5EF571C",
     "this.IconButton_52EFFDBA_5F1E_E744_41B2_0F85303B4491",
     {
      "children": [
       "this.IconButton_52EFFDBA_5F1E_E744_41BA_441B2FBE0236",
       "this.IconButton_52EFFDBA_5F1E_E744_41C7_B9851D2BBED4",
       "this.IconButton_52EFFDBA_5F1E_E744_41CB_F6879A3461A0"
      ],
      "borderSize": 0,
      "verticalAlign": "middle",
      "paddingRight": 0,
      "minWidth": 20,
      "width": 40,
      "scrollBarColor": "#000000",
      "height": "100%",
      "paddingTop": 0,
      "gap": 4,
      "borderRadius": 0,
      "class": "Container",
      "scrollBarWidth": 10,
      "horizontalAlign": "center",
      "backgroundOpacity": 0,
      "layout": "vertical",
      "shadow": false,
      "scrollBarMargin": 2,
      "id": "Container_52EFFDBA_5F1E_E744_41C3_F77D1A22E975",
      "data": {
       "name": "Container6563"
      },
      "paddingBottom": 0,
      "minHeight": 20,
      "creationPolicy": "delayed",
      "paddingLeft": 0,
      "scrollBarOpacity": 0.5,
      "scrollBarVisible": "rollOver",
      "contentOpaque": false,
      "overflow": "hidden"
     },
     "this.IconButton_52EFFDBA_5F1E_E744_41C6_388165D2943C",
     "this.IconButton_52EFFDBA_5F1E_E744_41D1_3BFDF2C580F9",
     {
      "verticalAlign": "middle",
      "borderSize": 0,
      "paddingRight": 0,
      "minWidth": 0,
      "mode": "toggle",
      "width": 40,
      "height": 40,
      "paddingTop": 0,
      "transparencyActive": true,
      "borderRadius": 0,
      "class": "IconButton",
      "horizontalAlign": "center",
      "backgroundOpacity": 0,
      "shadow": false,
      "pressedIconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C3_9571AC923236_pressed.png",
      "cursor": "hand",
      "iconURL": "skin/IconButton_52EFFDBA_5F1E_E744_41C3_9571AC923236.png",
      "id": "IconButton_52EFFDBA_5F1E_E744_41C3_9571AC923236",
      "data": {
       "name": "Button6569"
      },
      "paddingBottom": 0,
      "minHeight": 0,
      "paddingLeft": 0
     },
     "this.IconButton_52EFFDBA_5F1E_E744_4195_E83334EB0320"
    ],
    "borderSize": 0,
    "verticalAlign": "middle",
    "paddingRight": 0,
    "minWidth": 392,
    "width": 392,
    "scrollBarColor": "#000000",
    "height": "100%",
    "paddingTop": 0,
    "scrollBarOpacity": 0.5,
    "gap": 4,
    "borderRadius": 0,
    "class": "Container",
    "scrollBarWidth": 10,
    "horizontalAlign": "center",
    "layout": "horizontal",
    "shadow": false,
    "backgroundOpacity": 0,
    "scrollBarMargin": 2,
    "id": "Container_52EFFDBA_5F1E_E744_41A4_790C8B877FA2",
    "data": {
     "name": "Container6558"
    },
    "paddingBottom": 0,
    "minHeight": 20,
    "creationPolicy": "delayed",
    "paddingLeft": 0,
    "scrollBarVisible": "rollOver",
    "contentOpaque": false,
    "overflow": "hidden"
   }
  ],
  "borderSize": 0,
  "left": "0%",
  "verticalAlign": "middle",
  "paddingRight": 0,
  "minWidth": 1,
  "borderRadius": 0,
  "scrollBarColor": "#000000",
  "height": 142,
  "width": "100%",
  "paddingTop": 0,
  "gap": 10,
  "layout": "horizontal",
  "class": "Container",
  "scrollBarOpacity": 0.5,
  "scrollBarWidth": 10,
  "horizontalAlign": "center",
  "backgroundOpacity": 0,
  "shadow": false,
  "scrollBarMargin": 2,
  "bottom": "0%",
  "data": {
   "name": "Container44746"
  },
  "paddingBottom": 0,
  "minHeight": 1,
  "creationPolicy": "delayed",
  "paddingLeft": 0,
  "scrollBarVisible": "rollOver",
  "contentOpaque": false,
  "overflow": "scroll"
 }
], 
 "borderSize": 0,
 "verticalAlign": "top",
 "paddingRight": 0,
 "minWidth": 20,
 "scrollBarColor": "#000000",
 "height": "100%",
 "width": "100%",
 "paddingTop": 0,
 "gap": 10,
 "mouseWheelEnabled": true,
 "borderRadius": 0,
 "mobileMipmappingEnabled": false,
 "class": "Player",
 "scrollBarOpacity": 0.5,
 "scrollBarWidth": 10,
 "horizontalAlign": "left",
 "buttonToggleMute": "this.IconButton_52EFFDBA_5F1E_E744_41C3_9571AC923236",
 "shadow": false,
 "vrPolyfillScale": 0.5,
 "scrollBarMargin": 2,
 "scripts": {
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "resumeGlobalAudios": function(caller, excludeAudios){  if(window.currentGlobalAudiosActionCaller && window.currentGlobalAudiosActionCaller != caller) return; window.currentGlobalAudiosActionCaller = undefined; var audios = window.currentGlobalAudios; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(excludeAudios == undefined || excludeAudios.indexOf(a) == -1) audios[audio].play(); } },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller){  var audios = window.currentGlobalAudios; if(!audios) return; var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else if(player.get('state') == 'playing') { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getKey": function(key){  return window[key]; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "autotriggerAtStart": function(player, callback){  var stateChangeFunction = function(event){ if(event.data.state == 'playing'){ callback(); player.unbind('stateChange', stateChangeFunction, this); } }; player.bind('stateChange', stateChangeFunction, this); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "existsKey": function(key){  return key in window; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "unregisterKey": function(key){  delete window[key]; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var self = this; var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, self); playList.unbind('change', changePlayListFunction, self); } }; if(endFunction){ var playListItem = playList.get('items')[index]; var playListItemClass = playListItem.get('class'); if(playListItemClass == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "pauseGlobalAudios": function(caller, excludeAudios){  var audios = window.currentGlobalAudios; window.currentGlobalAudiosActionCaller = caller; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(a.get('state') == 'playing' && (excludeAudios == undefined || excludeAudios.indexOf(a) == -1)) a.pause(); } },
  "registerKey": function(key, value){  window[key] = value; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } }
 },
 "layout": "absolute",
 "id": "rootPlayer",
 "data": {
  "name": "Player43899"
 },
 "paddingBottom": 0,
 "minHeight": 20,
 "backgroundPreloadEnabled": true,
 "creationPolicy": "delayed",
 "start": "this.playAudioList([this.audio_D363AB0E_CA57_0A29_41D0_099A54A3C305]); this.mainPlayList.set('selectedIndex', 0)",
 "paddingLeft": 0,
 "scrollBarVisible": "rollOver",
 "contentOpaque": false,
 "overflow": "visible"
})