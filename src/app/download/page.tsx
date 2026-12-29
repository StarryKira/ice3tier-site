import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Choices } from "@/components/Choices";
import { Code } from "@/components/Code";
import { ReleaseInfo } from "@/components/Release";
import { commands, docs, file } from "@/links";
import { latestRelease } from "@/release";

export const metadata: Metadata = {
  title: "下载",
  description: "下载 ice3tier 桌面客户端、节点、控制器和命令行工具。支持 Linux、macOS 和 Windows。",
};

const DESKTOP = [
  ["macOS，Apple 芯片", "i3t-desktop-macos-aarch64.zip"],
  ["macOS，Intel", "i3t-desktop-macos-x86_64.zip"],
  ["Windows，x86_64", "i3t-desktop-windows-x86_64.zip"],
] as const;

/** System, and the end of the names of its files. */
const PROGRAMS = [
  ["Linux，x86_64", "linux-x86_64", ""],
  ["Linux，aarch64", "linux-aarch64", ""],
  ["macOS，Apple 芯片", "macos-aarch64", ""],
  ["macOS，Intel", "macos-x86_64", ""],
  ["Windows，x86_64", "windows-x86_64", ".exe"],
] as const;

export default async function Download() {
  const release = await latestRelease();
  return (
    <div className="wrap max-w-200 pt-10 md:pt-16">
      <h1 className="font-title text-[2.75rem] leading-tight tracking-[-.01em] md:text-[3.5rem]">下载</h1>
      <p className="mt-4 text-muted-foreground">
        <ReleaseInfo initial={release} />
      </p>
      <p className="mt-4">
        加入已有网络可用<a href="#desktop" className="link">桌面客户端</a>或<a href="#script" className="link">安装脚本</a>。自建网络请看<a href={docs("deploy/overview")} className="link">部署指南</a>。
      </p>

      <Part id="script" title="节点安装脚本">
        <p>脚本校验签名后安装节点，默认开机自启。Linux 未使用 systemd 时，需<a href={docs("deploy/nodes")} className="link">手动启动节点</a>。</p>
        <div className="mt-5">
          <Choices legend="操作系统" choices={[
            { name: "Linux 和 macOS", content: <Code label="在 Linux 和 macOS 上安装节点">{commands.installUnix}</Code> },
            { name: "Windows", content: <><Code label="在 Windows 上安装节点">{commands.installWindows}</Code><p className="mt-3 text-sm">请以管理员身份打开 PowerShell，依次执行安装和入网命令。</p></> },
          ]} />
        </div>
        <p className="mt-6">每台设备用一个注册令牌入网。管理员可在「添加节点」中生成令牌。</p>
        <div className="mt-4"><Code label="加入网络">{commands.join}</Code></div>
      </Part>

      <Part id="desktop" title="桌面客户端">
        <p>桌面客户端已包含节点程序。可用注册令牌入网，或在管理员启用浏览器登录后使用公司账号。</p>
        <ul className="mt-5 border-t">
          {DESKTOP.map(([system, name]) => (
            <li key={name} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b py-3.5">
              <span className="font-medium text-foreground">{system}</span>
              <a href={file(name)} className="link text-sm wrap-anywhere">{name}</a>
            </li>
          ))}
        </ul>
        <p className="mt-6">macOS 和 Windows 版均未进行代码签名。macOS 上请将解压后的 ice3tier.app 移到「应用程序」，首次打开前运行下方命令。</p>
        <div className="mt-4"><Code label="允许打开 ice3tier">{commands.quarantine}</Code></div>
        <p className="mt-4">Windows 上请解压后运行 ice3tier.exe。将 i3t.exe 和 wintun.dll 保留在同一目录。</p>
      </Part>

      <Part id="programs" title="手动安装">
        <p>按操作系统和处理器架构下载所需的程序。运行参数见<a href={docs("reference/other-install")} className="link">手动安装指南</a>。</p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-sm whitespace-nowrap">
            <thead>
              <tr className="border-b text-left text-xs text-muted-foreground *:py-2.5 *:pr-6 *:font-medium">
                <th scope="col">系统</th><th scope="col">节点</th><th scope="col">控制器</th><th scope="col">管理工具</th>
              </tr>
            </thead>
            <tbody>
              {PROGRAMS.map(([system, end, exe]) => (
                <tr key={end} className="border-b text-left *:py-3.5 *:pr-6">
                  <th scope="row" className="font-medium text-foreground">{system}</th>
                  {/* The node for Windows comes with wintun.dll. */}
                  <td><a href={file(`i3t-${end}${exe && ".zip"}`)} aria-label={`${system} 的节点`} className="link">i3t</a></td>
                  <td><a href={file(`i3t-controller-${end}${exe}`)} aria-label={`${system} 的控制器`} className="link">i3t-controller</a></td>
                  <td><a href={file(`i3tctl-${end}${exe}`)} aria-label={`${system} 的命令行管理工具`} className="link">i3tctl</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6">
          <a href={file("manifest.json")} className="link">manifest.json</a> 列出每个文件的大小和 SHA-256，它的 Ed25519 签名在 <a href={file("manifest.json.sig")} className="link">manifest.json.sig</a>。
        </p>
      </Part>
    </div>
  );
}

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-14 text-[.9375rem] text-muted-foreground md:mt-16">
      <h2 id={id} className="mb-2 text-xl font-semibold text-foreground">{title}</h2>
      {children}
    </section>
  );
}
