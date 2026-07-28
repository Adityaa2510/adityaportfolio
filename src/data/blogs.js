// To add, edit, or remove a blog post, see CONTENT_GUIDE.md in the project root
// for copy-paste templates and instructions.
export const BLOGS = [
  {
    date: "12.MAY.2026",
    title: "The Shift-Left Security Paradigm in CI/CD: Catch Vulnerabilities Before They Become Incidents",
    description: "How moving vulnerability scanning earlier in the SDLC — with Trivy and GitHub Actions — stops insecure containers from ever reaching production.",
    tags: ["DevSecOps", "CI/CD", "GitHub Actions", "Trivy", "Docker", "Security"],
    readTime: "6 MIN READ",
    isMedium: false,
    content: `
      <p>For years, software development has prioritized speed over security. Continuous Integration and Continuous Deployment (CI/CD) pipelines have enabled engineering teams to ship features faster than ever before. Yet many organizations still rely on a security model that performs vulnerability scanning only after the application has been built — or worse, after it has already been deployed.</p>
      <p>This traditional workflow creates a dangerous period known as the <strong>vulnerability window</strong>, where insecure dependencies, vulnerable container images, or misconfigured infrastructure can move through multiple stages of the deployment pipeline before anyone notices.</p>
      <p>As software delivery accelerates, security can no longer be treated as a final checkpoint. It must become an integrated part of the development lifecycle.</p>
      <blockquote>"Security at the speed of DevOps requires integrating tools directly into the environments where developers already work. If it isn't automated, it isn't secure."</blockquote>

      <h2>The Vulnerability Window</h2>
      <p>Consider a typical CI/CD workflow used by many development teams.</p>
      <pre><code>Developer Pushes Code
        │
        ▼
      Build
        │
        ▼
   Unit Testing
        │
        ▼
 Docker Image Build
        │
        ▼
    Deploy to Staging
        │
        ▼
 🔍 Security Scan</code></pre>
      <p>At first glance, this pipeline appears efficient. The application compiles successfully, automated tests pass, the Docker image is built, and deployment begins. Only after all of these steps does the security scanner start analyzing the application.</p>
      <p>Imagine the Docker image contains a critical OpenSSL vulnerability or an outdated package with a known remote code execution (RCE) exploit. The vulnerability has already traveled through the pipeline before the scan identifies it.</p>
      <p>This delay introduces several problems:</p>
      <ul>
        <li>Development time is wasted building vulnerable artifacts.</li>
        <li>Staging environments become exposed.</li>
        <li>Rollbacks delay releases.</li>
        <li>Engineers spend additional time debugging and patching.</li>
        <li>Security becomes a bottleneck rather than an integrated process.</li>
      </ul>
      <p>The longer a vulnerability remains undetected, the more expensive it becomes to fix.</p>

      <h2>What Is Shift-Left Security?</h2>
      <p>Shift-Left Security is a DevSecOps practice that moves security testing earlier in the Software Development Life Cycle (SDLC). Instead of waiting until deployment, security validation occurs immediately after code is committed.</p>
      <pre><code>Traditional Pipeline          Shift-Left Pipeline

Code                           Code
 │                              │
 ▼                              ▼
Build                        Security Scan
 │                              │
 ▼                              ▼
Test                          Build
 │                              │
 ▼                              ▼
Deploy                        Testing
 │                              │
 ▼                              ▼
Security Scan                 Deploy</code></pre>
      <p>By shifting security closer to the developer, vulnerabilities are detected within minutes rather than days or weeks. Developers receive immediate feedback, reducing remediation costs while preventing insecure artifacts from ever reaching production.</p>

      <h2>Introducing Trivy</h2>
      <p>One of the most widely adopted open-source security scanners in the cloud-native ecosystem is <strong>Trivy</strong>, developed by Aqua Security.</p>
      <p>Trivy provides comprehensive vulnerability scanning for:</p>
      <ul>
        <li>Docker container images</li>
        <li>Operating system packages</li>
        <li>Kubernetes manifests</li>
        <li>Infrastructure as Code (Terraform, Helm)</li>
        <li>Language dependencies</li>
        <li>Software Bill of Materials (SBOM)</li>
        <li>Secrets and exposed credentials</li>
        <li>File systems</li>
      </ul>
      <p>Because Trivy integrates seamlessly with GitHub Actions, GitLab CI, Jenkins, Azure DevOps, and many other CI/CD platforms, it enables automated security validation on every commit. Rather than relying on periodic security assessments, every code change is evaluated automatically.</p>

      <h2>Automating Security with GitHub Actions</h2>
      <p>One of the simplest ways to implement Shift-Left Security is by integrating Trivy directly into a GitHub Actions workflow.</p>
      <pre><code>name: Security Scan

on:
  push:
    branches:
      - main
      - develop

jobs:
  trivy-scan:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Build Docker Image
        run: docker build -t my-app:\${{ github.sha }} .

      - name: Run Trivy Vulnerability Scanner
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: my-app:\${{ github.sha }}
          format: table
          severity: CRITICAL,HIGH
          exit-code: 1
          ignore-unfixed: true</code></pre>
      <p>Although the workflow is only a few lines long, it fundamentally changes the security posture of an engineering team. If Trivy detects a <strong>HIGH</strong> or <strong>CRITICAL</strong> vulnerability, the pipeline exits with a non-zero status code, causing the build to fail automatically. The vulnerable image never proceeds to deployment.</p>

      <h2>How the Workflow Operates</h2>
      <img src="/trivy-security-workflow-diagram.svg" alt="Diagram of the GitHub Actions and Trivy CI/CD security workflow, showing the pipeline branching into a safe path that deploys to production and a failure path that blocks the pipeline when critical or high vulnerabilities are found" />
      <p>Instead of treating security as a manual approval process, the pipeline itself becomes the enforcement mechanism. Every commit is checked out, built, and scanned automatically — and only images with no critical or high findings are allowed to continue toward deployment.</p>

      <h2>Why This Approach Matters</h2>
      <p>Integrating security into CI/CD delivers benefits that extend beyond vulnerability detection.</p>
      <p>Developers receive instant feedback whenever insecure dependencies are introduced. Security teams gain consistent policy enforcement without manually reviewing every deployment. Organizations reduce security debt by fixing issues while the code is still fresh in the developer's mind.</p>
      <p>Most importantly, vulnerabilities are prevented from progressing through the software delivery pipeline. Every failed build represents a successful security control.</p>

      <h2>Building a Complete Shift-Left Strategy</h2>
      <p>Container scanning is only one layer of a modern DevSecOps pipeline. Organizations often combine multiple security tools to provide defense in depth.</p>
      <table>
        <thead>
          <tr>
            <th>Pipeline Stage</th>
            <th>  Security Tool</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Source Code</td>
            <td>Gitleaks</td>
            <td> Detect exposed secrets and API keys</td>
          </tr>
          <tr>
            <td>Dependencies </td>
            <td>Trivy, Dependabot  </td>
            <td>Scan vulnerable libraries  </td>
          </tr>
          <tr>
            <td>  Static Analysis  </td>
            <td>  Semgrep, CodeQL  </td>
            <td>   Identify insecure coding practices  </td>
          </tr>
          <tr>
            <td>Infrastructure</td>
            <td>Checkov, Trivy </td>
            <td>Validate Terraform and Kubernetes manifests</td>
          </tr>
          <tr>
            <td>Containers</td>
            <td>Trivy</td>
            <td>Scan Docker images for vulnerabilities</td>
          </tr>
          <tr>
            <td>Artifact Signing</td>
            <td>Cosign</td>
            <td>Verify image integrity</td>
          </tr>
          <tr>
            <td>  Runtime Security  </td>
            <td>Falco  </td>
            <td>Detect suspicious container activity</td>
          </tr>
        </tbody>
      </table>
      <p>When combined, these tools create multiple automated security checkpoints throughout the software development lifecycle.</p>

      <h2>Final Thoughts</h2>
      <p>Shift-Left Security is more than a DevSecOps buzzword — it represents a fundamental change in how modern engineering teams build software. By integrating vulnerability scanning directly into CI/CD pipelines, organizations detect issues earlier, reduce remediation costs, and prevent insecure software from ever reaching production.</p>
      <p>A simple GitHub Actions workflow powered by Trivy transforms security from a reactive process into a proactive safeguard.</p>
      <p>In today's fast-moving development environments, security should not be the final gate before deployment. It should be the very first quality check every commit must pass.</p>
      <p>The most secure software isn't the one that finds vulnerabilities in production — it's the one that never allows them to reach production in the first place.</p>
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
  },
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
  }
];
