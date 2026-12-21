# Computer Networking: A Top-Down Approach

## Descriptions

- Offered by: UMass
- Prerequisites: basic knowledge about computer system
- Programming Languages: None
- Difficulty: 🌟🌟🌟
- Class Hour: 40 hours

The Kurose and Ross companion site supports *Computer Networking: A Top-Down Approach* with free lectures, quizzes, and Wireshark labs.

### Overview

Checked on 2026-12-21. This is the authors' companion website for the textbook *Computer Networking: A Top-Down Approach* by Jim Kurose and Keith Ross (University of Massachusetts Amherst), not a for-credit university course and not tied to a semester. The 9th edition was published by Pearson in summer 2025; the first edition appeared 26 years earlier and the book has been translated into 14 languages. The site is organized for self-study: online video lectures, PowerPoint slides, interactive end-of-chapter problems, knowledge checks, interactive animations, and free Wireshark labs.

The online video lectures are still based on the 8th edition and are being updated to the 9th edition; chapters 1–7 have lecture links (a few sections in chapters 5 and 6 are still missing, and chapters 7 onward are marked as forthcoming), while chapter 8 on network security has no linked lecture yet. The knowledge checks and interactive problems pair with the videos. Wireshark labs in version 9.0 are freely downloadable as PDF and Word files, with a trace archive (`wireshark-traces-9e.zip`). Their topics are Getting Started, HTTP, DNS, TCP, UDP, IP, NAT, DHCP, Ethernet and ARP, 802.11 WiFi (Basic and WiFi Radio), 5G (Radio, and Finding and Joining), and TLS; the 9.0 labs are substantially the same as the 8.1 labs and use newer trace files. Instructor solutions are distributed by the publisher only, not on the public site.

The course requires basic computer systems knowledge and specifies no programming language. The companion site's public programming exercises have no centralized grading or deadlines. The site supports protocol intuition and packet analysis, optionally paired with Stanford's [CS144](./CS144.en.md) for a from-scratch implementation course. The 9th-edition site explicitly notes that the textbook can be accessed as an online book, a hardcopy rental, or a purchased hardcopy.

## Study Plan

### Week 1: Computer networks and the Internet

- **Topic:** The Internet as a network of networks, protocol layers, service models, delay, loss, and throughput.
- **Practice:** Read Chapter 1 and watch the matching online lectures with the knowledge checks open. Complete the Wireshark Getting Started lab (9.0) and inspect the provided trace files before capturing live traffic.
- **Checkable output:** A short annotated capture of one HTTP or DNS packet showing the Ethernet, IP, and transport headers, plus written answers to the Chapter 1 knowledge checks.

### Week 2: The application layer

- **Topic:** Web and HTTP, electronic mail, DNS, peer-to-peer applications, video streaming, and content distribution networks.
- **Practice:** Read Chapter 2, then complete the 9.0 Wireshark HTTP and DNS labs. Predict the HTTP and DNS message exchanges before opening the captures. Separately sketch how the local DNS resolver follows referrals from the root and TLD servers to the authoritative server on a cache miss.
- **Checkable output:** Annotate the HTTP headers and response status code. Label the DNS query and response between the client and its local resolver. Include a separate diagram of the upstream lookup steps.

### Week 3: The transport layer

- **Topic:** Multiplexing, UDP, reliable data transfer, TCP connection management, flow control, and congestion control.
- **Practice:** Read Chapter 3 and complete the Wireshark TCP and UDP labs. In the TCP trace, locate the three-way handshake and a receiver window update, then determine whether the upload stream contains any retransmissions.
- **Checkable output:** A TCP timeline table listing sequence numbers, acknowledgment numbers, and window values. Report whether a retransmission was observed and cite the sequence number ranges you checked in the same direction. Report “no retransmission observed” if the ranges do not overlap.

### Week 4: The network layer, data plane

- **Topic:** Router internals, IPv4 and IPv6, generalized forwarding, middleboxes, and packet scheduling.
- **Practice:** Read Chapter 4 and complete the Wireshark IP lab. Reconstruct one datagram's header fields and explain how a router would decrement TTL and recompute the checksum.
- **Checkable output:** A fault-free forwarding walkthrough for a packet from a local host through two routers, with header fields before and after each hop.

### Week 5: The network layer, control plane

- **Topic:** Routing algorithms (link-state and distance-vector), OSPF, BGP, and software-defined networking.
- **Practice:** Read Chapter 5, watch the available lectures, and work through the interactive routing problems. Use a small five-node graph to run Dijkstra and distance-vector updates by hand.
- **Checkable output:** Hand-computed shortest-path trees and distance-vector tables for the same graph, with the convergence steps and a note on why count-to-infinity appears without split horizon.

### Week 6: The link layer

- **Topic:** Error detection and correction, multiple access, Ethernet, switches, VLANs, and link virtualization.
- **Practice:** Read Chapter 6 and complete the Wireshark Ethernet/ARP lab. Use the trace to follow an ARP request and reply and explain how a switch learns the source MAC address.
- **Checkable output:** An annotated ARP exchange plus a switch forwarding table built from the observed source addresses; a CRC calculation worked by hand for a short frame.

### Week 7: Wireless and mobile networks

- **Topic:** 802.11 wireless LANs, cellular networks, mobility management, and wireless link characteristics.
- **Practice:** Read Chapter 7 and complete the Wireshark 802.11 and 5G labs using the provided traces if wireless capture hardware is unavailable.
- **Checkable output:** Notes comparing 802.11 association, CSMA/CA, and 5G registration procedures, with the observed management frames identified from the traces.

### Week 8: Network security and review

- **Topic:** Symmetric and public-key cryptography, authentication, message integrity, TLS, firewalls, and intrusion detection.
- **Practice:** Read Chapter 8 (the online lecture for this chapter is not yet posted), complete the Wireshark TLS 9.0 lab, and review the interactive end-of-chapter problems across all chapters.
- **Checkable output:** A TLS handshake trace annotated with the ClientHello, ServerHello, certificate, and key-exchange messages, plus a one-page summary of a packet's end-to-end journey.

## Projects and Practice

The [Programming Assignments](https://gaia.cs.umass.edu/kurose_ross/programming.php) page offers exercises including Webserver, UDP Pinger, reliable data transfer (RDT), and Distance Vector. The programming exercises and Wireshark labs are public, with solutions available to instructors. The practice below is self-designed and not part of an official syllabus or grade.

### Official Wireshark labs (9.0 edition)

- **Steps:** Download the 9.0 lab PDF or Word file and the 9.0 trace archive (`wireshark-traces-9e.zip`) from the Wireshark Labs page. Predict the relevant header fields and protocol messages before opening the trace; then work through Getting Started, HTTP, DNS, TCP, UDP, IP, NAT, DHCP, Ethernet/ARP, 802.11 WiFi, 5G, and TLS.
- **Check:** Each lab's answers can be checked against the trace itself: the captured fields, message sequences, and timing should match the reasoning. For instructor use only, solutions are available from the publisher through the instructors' page; self-learners have no official answer key or grade.
- **Pitfalls:** Browsers that negotiate HTTP/3 and QUIC can hide HTTP/1.1 traffic from a basic capture, and VPNs alter the observed addresses and routes; the lab introduction calls out both cases. The 8th-edition labs use different trace files, so keep the 9.0 labs and the 9e trace archive together.

### Self-designed practice (not official assignments)

- **Packet-journey report:** Capture one full page load from a browser, identify the DNS, TCP, TLS, and HTTP steps, and write a one-page trace of the messages and delays. Check the result against Chapters 1–3 and the Wireshark TLS lab; a common pitfall is attributing connection setup delay to server processing without checking timestamps.
- **Protocol comparison notes:** Use the interactive problems and knowledge checks to compare TCP and UDP behavior on the same trace. For a sequence of labs that builds a complete protocol stack, pair this track with [CS144](./CS144.en.md).

## Course Resources

- Course Website: <https://gaia.cs.umass.edu/kurose_ross/index.php>
- Recordings: <https://gaia.cs.umass.edu/kurose_ross/lectures.php>
- Textbooks: *Computer Networking: A Top-Down Approach*, 9th edition (Pearson, 2025); the online lectures were recorded for the 8th edition and are being updated
- Assignments: [Wireshark labs](https://gaia.cs.umass.edu/kurose_ross/wireshark.php) and [public programming exercises](https://gaia.cs.umass.edu/kurose_ross/programming.php)
- Other materials: [knowledge checks](https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/), [interactive end-of-chapter problems](https://gaia.cs.umass.edu/kurose_ross/interactive/), [interactive animations](https://gaia.cs.umass.edu/kurose_ross/animations.php), [PowerPoint slides](https://gaia.cs.umass.edu/kurose_ross/ppt.php)
- Use the companion site for protocol analysis and standalone coding exercises. Stanford [CS144](./CS144.en.md) provides a sequence of C++ labs for building a complete stack.

## Personal Resources

The resources and assignments used by @PKUFlyingPig are maintained in [PKUFlyingPig/Computer-Network-A-Top-Down-Approach - GitHub](https://github.com/PKUFlyingPig/Computer-Network-A-Top-Down-Approach).
