import { launchFirefox, quitFirefox, screenshotFirefox, setFirefoxWindowBounds } from "../modules/firefox.js";
import * as path from "path";
import { wait } from "../modules/wait.js";
import meow from "meow";

const profileName = "js-primer";


const cli = meow(`
    Usage
      $ screenshot <input>

    Options
      --url         open url
      --output, -o  output path of image

    Examples
      $ screenshot --url "http://127.0.0.1:8080/final/final/" --output ./output.png
`, {
    importMeta: import.meta,
    flags: {
        url: {
            type: "string",
            isRequired: true
        },
        output: {
            type: "string",
            shortFlag: "o",
            isRequired: true
        }
    }
});
const outputFilePath = path.resolve(process.cwd(), cli.flags.output);
(async function() {
    await quitFirefox();
    await wait(1000);
    await launchFirefox({
        url: cli.flags.url,
        profileName
    });
    await wait(1000);
    await setFirefoxWindowBounds();
    await wait(1000);
    await screenshotFirefox(outputFilePath);
    await quitFirefox();
})();
