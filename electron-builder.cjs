const repo = process.env.NU_RELEASE_REPO;
const manualMac = process.env.NU_MANUAL_MAC === "true";
if (
  manualMac &&
  (!repo || !require("./package.json").version.includes("-dev."))
)
  throw Error("Manual macOS updates are only available for Dev releases");
module.exports = {
  appId: "dev.nukind.desktop",
  directories: { output: "release" },
  files: ["dist/*.js", "dist/ui/**/*"],
  artifactName: "Nu-${version}-${arch}.${ext}",
  extraMetadata: { updateRepo: repo, manualMac },
  publish:
    repo && !manualMac
      ? {
          provider: "github",
          owner: repo.split("/")[0],
          repo: repo.split("/")[1],
          channel: "latest",
        }
      : null,
  mac: {
    icon: "brand/nu.icns",
    target: manualMac ? ["dmg"] : ["dmg", "zip"],
    ...(manualMac
      ? { identity: "-", hardenedRuntime: false, notarize: false }
      : repo
        ? { forceCodeSigning: true, notarize: true }
        : { identity: null }),
  },
  win: { target: "nsis", forceCodeSigning: !!repo },
  linux: { target: "AppImage", category: "Development" },
};
