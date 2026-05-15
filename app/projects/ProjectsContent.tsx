"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import Link from "next/link";
import Reveal from "@/src/components/Reveal";

const items = [
  {
    type: "blog",
    label: "BLOG // ARCHITECTURE",
    title: "Scalable Avionics Bus Systems",
    date: "2024.05.12",
    desc: "Deep dive into deterministic message routing for high-reliability flight control systems. Analyzing latency overhead in redundant CAN-FD configurations vs traditional ARINC 429.",
    span: "md:col-span-8",
    slug: "scalable-avionics-bus-systems",
  },
  {
    type: "snippet",
    label: "SNIPPET // ROS2",
    title: "Lifecycle Node Mgr",
    code: `class NavManager(Node):
  def __init__(self):
    super().__init__('nav_mgr')
    self.state = 'UNCONFIGURED'
    
  def on_configure(self, state):
    self.get_logger().info("Init...")
    return TransitionCallbackReturn.SUCCESS`,
    desc: "Robust management of managed nodes for critical robotic subsystems.",
    span: "md:col-span-4",
  },
  {
    type: "snippet",
    label: "SNIPPET // C++",
    title: "CRC-32 Hardware",
    code: `uint32_t calculate_crc(uint8_t *data) {
  CRC->DR = 0xFFFFFFFF;
  for(int i=0; i<LEN; i++) {
    CRC->DR = data[i];
  }
  return CRC->DR;
}`,
    desc: "Optimized hardware-level checksum validation for telemetry packets.",
    span: "md:col-span-4",
  },
  {
    type: "blog",
    label: "BLOG // KERNEL",
    title: "Microkernel Isolation",
    date: "2024.04.08",
    desc: "Evaluating the security benefits of Capability-based addressing in seL4 for avionics safety-critical tasks.",
    tags: ["Domain: Security", "Stack: L4/Microkernel"],
    span: "md:col-span-8",
    slug: "microkernel-isolation",
  },
  {
    type: "snippet",
    label: "SNIPPET // ROS2",
    title: "TF2 Buffer Lookup",
    code: `t = tf_buffer.lookup_transform(
    'base_link', 
    'camera_frame',
    rclpy.time.Time()
)`,
    span: "md:col-span-4",
  },
  {
    type: "blog",
    label: "BLOG // SENSOR FUSION",
    title: "EKF for UAV Navigation",
    date: "2024.03.20",
    desc: "Implementation details for an Extended Kalman Filter integrating IMU, GPS, and Barometric pressure for stable hovering in turbulent environments.",
    span: "md:col-span-8",
    slug: "ekf-for-uav-navigation",
  },
];

export default function Projects() {
  return (
    <div className="max-w-7xl mx-auto px-gutter py-xl">
      <Reveal>
        <section className="pb-xl border-b border-outline-variant mb-xl">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm font-label-md text-label-md text-tertiary uppercase">
              <span>PATH: /ROOT/LAB/KNOWLEDGE_BASE</span>
              <span className="w-2 h-4 bg-tertiary animate-[blink_1s_step-end_infinite]" />
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface uppercase mt-sm tracking-tight">
              Technical Repository
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl line-clamp-2">
              Documentation of R&amp;D efforts, architectural patterns, and low-level engineering
              snippets across Avionics, ROS, and Distributed Systems.
            </p>
          </div>
        </section>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {items.map((item, i) => (
          <Reveal key={i} delay={0.05 * i} className={`${item.span} h-full`}>
            <div
              className={`group h-full ${
                item.type === "blog"
                  ? "bg-surface-container-lowest border border-outline-variant hover:border-secondary transition-all p-md"
                  : "bg-surface-container-low border border-outline-variant p-md flex flex-col gap-md"
              }`}
            >
              {item.type === "blog" ? (
                <div className="flex flex-col gap-md h-full">
                  <div className="flex justify-between items-start">
                    <span className="font-label-md text-label-md text-secondary uppercase">
                      {item.label}
                    </span>
                    {item.date && (
                      <span className="border border-outline-variant px-sm py-xs font-label-md text-label-md text-outline">
                        {item.date}
                      </span>
                    )}
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface uppercase">
                    {item.title}
                  </h3>
                  {item.desc && (
                    <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
                  )}
                  {item.tags && (
                    <div className="space-y-sm mt-auto">
                      {item.tags.map((t) => (
                        <div key={t} className="flex items-center gap-sm">
                          <div className="w-2 h-2 bg-primary" />
                          <span className="font-label-md text-[10px] text-outline uppercase">{t}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-md mt-auto">
                    <Link
                      href={`/log/${item.slug}`}
                      className="flex-1 py-sm border border-secondary/50 text-secondary font-label-md text-body-lg hover:bg-secondary hover:text-on-secondary transition-all text-center block cursor-pointer"
                    >
                      READ_LOGS
                    </Link>
                    <button className="flex-1 py-sm border border-outline-variant text-outline font-label-md text-body-lg hover:text-on-surface transition-all cursor-pointer">
                      SOURCE_REF
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-tertiary uppercase">{item.label}</span>
                    <h3 className="font-headline-md text-headline-md text-on-surface mt-xs">{item.title}</h3>
                  </div>
                  {item.code && (
                    <div className="bg-surface-dim p-sm border border-outline-variant font-label-md text-[11px] leading-tight overflow-x-auto text-primary/70">
                      <pre><code>{item.code}</code></pre>
                    </div>
                  )}
                  {item.desc && (
                    <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
                  )}
                  <button className="mt-auto py-sm border border-primary/50 text-primary font-label-md text-body-lg hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
                    {item.label.includes("ROS2") ? "CP_CLIPBOARD" : "OPEN_MODULE"}
                  </button>
                </>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <section className="mt-xl p-md bg-surface-container-low border border-outline-variant font-label-md">
          <div className="flex items-center justify-between mb-sm border-b border-outline-variant pb-xs">
            <span className="text-label-md text-outline">SYSTEM_OUTPUT.LOG</span>
            <Terminal className="w-3.5 h-3.5 text-outline" />
          </div>
          <div className="text-[12px] space-y-1">
            <p className="text-secondary">[OK] Scanning knowledge_base/repository...</p>
            <p className="text-on-surface-variant">[INFO] 3 Blogs and 4 Snippets loaded into index.</p>
            <p className="text-on-surface-variant">[INFO] All systems operational in LAB_CLUSTER_01</p>
            <div className="flex items-center gap-sm mt-md">
              <span className="text-primary">&gt;</span>
              <span className="text-on-surface">LAB_SEARCH --query=&quot;ROS Avionics&quot; --format=bento</span>
              <span className="w-2 h-4 bg-primary animate-[blink_1s_step-end_infinite] ml-1" />
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
