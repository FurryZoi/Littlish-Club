import { BaseSubscreen } from "zois-core/ui";
import { WardrobeMenu } from "../wardrobeMenu";
import { DISCORD_SERVER_LW_OUTFITS_CHANNEL_LINK } from "@/constants";

export class AboutWardrobeMenu extends BaseSubscreen {
    private currentAppearance: {
        name: string
        creator: string
        bundle: string
    };

    get name() {
        return "About";
    }

    constructor(currentAppearance: {
        name: string
        creator: string
        bundle: string
    }) {
        super();
        this.currentAppearance = currentAppearance;
    }

    protected onLoad() {
        this.createText({
            text: `**Littlish Wardrobe** is library of cute ABDL-themed outfits. Want to see your outfit there? Join our discord and send the base64 code of the outfit in "${DISCORD_SERVER_LW_OUTFITS_CHANNEL_LINK}" and don't forget to specify your name.`,
            width: 1650,
            x: 200,
            y: 220,
            fontSize: 6,
        });

        this.createText({
            text: "Outfit can **always** be renamed, changed and deleted at the request of the author.",
            width: 1650,
            x: 200,
            y: 650,
            fontSize: 6,
            padding: 2,
            withBackground: true
        });
    }

    public exit(): void {
        super.exit();
        this.setPreviousSubscreen();
        this.setSubscreen(new WardrobeMenu(this.currentAppearance));
    }
}