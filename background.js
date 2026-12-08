import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3/+esm";

const ID = "com.descrycao";

OBR.onReady(() => {
  OBR.contextMenu.create({
    id: `${ID}/menu`,
    icons: [
      {
        icon: "/icon.svg",
        label: "Ver descrição",
        filter: { every: [{ key: "type", value: "IMAGE" }], max: 1 },
      },
    ],
    onClick(_context, elementId) {
      OBR.popover.open({
        id: `${ID}/popover`,
        url: "/popover.html",
        width: 360,
        height: 580,
        anchorElementId: elementId,
      });
    },
  });
});
