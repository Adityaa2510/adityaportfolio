export const BLOGS = [
  {
    date: "24.JUN.2026",
    title: "Hardening Kubernetes Clusters in 2026",
    description: "A deep dive into advanced eBPF-based security monitoring and zero-day threat mitigation in modern K8s environments.",
    tags: ["Kubernetes", "eBPF", "Security"],
    readTime: "8 MIN READ",
    isMedium: false,
    content: `
      <h2>The eBPF Revolution</h2>
      <p>Traditional sidecar proxies and kernel modules are becoming obsolete. With the rise of eBPF (Extended Berkeley Packet Filter), we can now run sandboxed programs directly within the operating system kernel.</p>
      <blockquote>"Security observability must be agentless and kernel-native. Anything else introduces unacceptable latency and blind spots."</blockquote>
      <h2>Zero-Day Threat Mitigation</h2>
      <p>By hooking directly into syscalls, we can instantly detect anomalous behavior—like unexpected privilege escalation or unauthorized file access—before the malicious payload even finishes executing.</p>
      <pre><code>// Example eBPF probe for detecting unauthorized execve
SEC("kprobe/sys_execve")
int bpf_prog1(struct pt_regs *ctx) {
    char fmt[] = "execve called\\n";
    bpf_trace_printk(fmt, sizeof(fmt));
    return 0;
}</code></pre>
      <p>This allows us to drop malicious network packets or kill compromised containers in microseconds, creating a self-healing Kubernetes cluster.</p>
    `
  },
  {
    date: "12.MAY.2026",
    title: "The Shift-Left Paradigm in CI/CD",
    description: "How to effectively integrate tools like Trivy and SonarQube directly into GitHub Actions without bottlenecking developer velocity.",
    tags: ["CI/CD", "DevSecOps", "Automation"],
    readTime: "6 MIN READ",
    isMedium: false,
    content: `
      <h2>The Vulnerability Window</h2>
      <p>In traditional CI/CD setups, security is often treated as an afterthought. We build, we test, we deploy, and <em>then</em> we scan. This creates a critical vulnerability window where compromised dependencies or misconfigured containers can slip into staging—or worse, production.</p>
      <blockquote>"Security at the speed of DevOps requires integrating tools directly into the environments where developers already live. If it isn't automated, it isn't secure."</blockquote>
      <h2>Enter Trivy</h2>
      <p>By integrating tools like Aqua Security's Trivy directly into GitHub Actions, we enforce a zero-trust policy at the commit level. If an image contains a CVE with a HIGH or CRITICAL severity, the build fails immediately.</p>
      <pre><code>name: Security Scan
on: [push]
jobs:
  trivy-scan:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v2
      - name: Run Trivy vulnerability scanner
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: 'my-registry/my-app:\${{ github.sha }}'
          format: 'table'
          exit-code: '1'
          severity: 'CRITICAL,HIGH'</code></pre>
      <p>This simple YAML snippet completely fundamentally changes the security posture of an engineering team. It shifts the responsibility of security to the left, catching flaws before they are ever compiled into a deployable artifact.</p>
    `
  },
  {
    date: "03.MAR.2026",
    title: "Zero-Trust Architecture: A Practical Guide",
    description: "Implementing identity-aware proxying and micro-segmentation across multi-cloud infrastructure using HashiCorp Vault.",
    tags: ["Zero-Trust", "AWS", "Vault"],
    readTime: "10 MIN READ",
    isMedium: true,
    url: "https://medium.com/@alexmercer/zero-trust"
  }
];
