import { launchFirefox, quitFirefox, setFirefoxWindowBounds } from "../modules/firefox.js";
import { wait } from "../modules/wait.js";
import meow from "meow";
import { sendKeyStroke } from "../modules/keyboard-util.js";

const profileName = "js-primer";


const cli = meow(`
    Usage
      $ launch-firefox <input>

    Options
      --url         open url
      --devTools    open devTools

    Examples
      $ launch-firefox --url "http://127.0.0.1:8080/final/final/"
`, {
    importMeta: import.meta,
    flags: {
        url: {
            type: "string",
            isRequired: true
        },
        devTools: {
            type: "boolean"
        }
    }
});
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
    if (cli.flags.devTools) {
        await sendKeyStroke("i", {
            command: true,
            option: true
        });
    }
})();
