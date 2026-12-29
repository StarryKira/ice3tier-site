/** Every address outside of this site, and the commands made of them. */

export const repo = "https://github.com/fuqiuluo/ice3tier";
export const changelog = `${repo}/blob/main/CHANGELOG.md`;
export const releases = `${repo}/releases/latest`;

/** The documentation is a site of its own. When it moves, change the address here and the pages that are named in docs(). */
const documentation = "https://fuqiuluo.github.io/ice3tier";

/** One page of the documentation, like docs("deploy/relay"). */
export const docs = (page = "") => `${documentation}/${page && `${page}/`}`;

/** One file of the latest release. */
export const file = (name: string) => `${releases}/download/${name}`;

const deploy = "https://raw.githubusercontent.com/fuqiuluo/ice3tier/main/deploy";

/** What stands in <> is for the reader to fill in. */
export const commands = {
  installUnix: `curl -fsSL ${deploy}/install.sh | sh`,
  installWindows: `irm ${deploy}/install.ps1 | iex`,
  join: "echo <注册令牌> | i3t join",
  quarantine: "xattr -dr com.apple.quarantine /Applications/ice3tier.app",
};
