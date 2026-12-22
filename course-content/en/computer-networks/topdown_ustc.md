# USTC Computer Networking:A Top-Down Approach

## Descriptions

- Offered by: USTC
- Instructor: Quan Zheng, Jian Yang
- Prerequisites: operating system (not required)
- Programming Languages: None
- Difficulty: 🌟🌟🌟
- Class Hour: 40 hours

USTC's top-down networking course by Quan Zheng and Jian Yang uses the seventh edition of Kurose and Ross, with 69 recorded lectures on Bilibili.

### Overview

Checked on 2026-12-21. This is a formal undergraduate course for the Department of Automation at the University of Science and Technology of China (USTC), taught since 1996. The instructor's teaching page lists the course, the slide archive `cn.zip`, and the Bilibili recordings, and its footer shows a last modification date of 2018-08-20. The Bilibili series is titled as the complete course by Zheng Quan and Yang Jian on *Computer Networking: A Top-Down Approach*; it contains 69 videos published on 2021-01-07 and records the autumn 2020 USTC Automation undergraduate offering. The textbook is the 7th edition of *Computer Networking: A Top-Down Approach* (Kurose and Ross, Mechanical Industry Press, 2016).

The Bilibili description notes that the small lecture PDFs are shared through Quark cloud links for the 2020 and 2025 versions, that the instructor only answers general principle questions in the comments and does not respond to homework requests, and that other teaching materials are not distributed for copyright reasons. The public course page itself provides the slide archive, the course video link, and the textbook reference; there are no public programming assignments, autograder, or official answer keys. An operating systems course is listed as helpful but explicitly not required, and no programming language is required because the course is lecture and textbook driven. The recorded lectures cover most of the textbook and include material tested in the course exams.

## Study Plan

### Week 1: Computer networks and the Internet

- **Topic:** Network edge and core, packet switching, delay and loss, protocol layers, and service models.
- **Practice:** Read Chapter 1 of the 7th edition and then watch the corresponding Bilibili lectures with the slides open; solve the chapter's delay and throughput calculation exercises on paper.
- **Checkable output:** A one-page layered model diagram with the path of a request from browser to server, plus worked delay calculations for transmission, propagation, processing, and queuing delay.

### Week 2: The application layer

- **Topic:** HTTP, FTP, email, DNS, peer-to-peer file distribution, and CDN basics.
- **Practice:** Read Chapter 2 and watch the matching lectures. Use browser developer tools or `curl -v` to inspect one HTTP request. Separately, use `tcpdump` or Wireshark to capture an `nslookup` query to your local DNS resolver over plain DNS.
- **Checkable output:** Annotate the HTTP request and response headers, then label the client’s DNS query and the resolver’s response with the query name, record type, and answer. The resolver’s upstream iterative queries are outside this capture. See page 1 of [Wireshark DNS v9.0](https://www-net.cs.umass.edu/wireshark-labs/Wireshark_DNS_v9.pdf) for the client-side view. This is a self-designed exercise.

### Week 3: The transport layer

- **Topic:** UDP, reliable data transfer, TCP segment structure, connection management, and flow control.
- **Practice:** Read Chapter 3 and watch the TCP lectures. Draw the TCP state machine from memory, then capture a handshake and teardown with `tcpdump` to check the flags and sequence numbers.
- **Checkable output:** A hand-drawn TCP state diagram plus a capture excerpt identifying SYN, SYN-ACK, ACK, FIN, and ACK segments (self-designed practice).

### Week 4: Transport congestion control

- **Topic:** TCP congestion control, TCP Reno, throughput models, and fairness.
- **Practice:** Read the congestion-control sections of Chapter 3 and watch the matching lectures. Work through a congestion-window trace by hand when a timeout and three duplicate ACKs occur.
- **Checkable output:** A congestion-window versus round graph derived by hand from the textbook rules, with the timeout and fast-recovery points labeled.

### Week 5: The network layer, data plane

- **Topic:** IPv4 and IPv6, NAT, IP fragmentation, router architecture, and packet scheduling.
- **Practice:** Read Chapter 4 and watch the lectures. Capture an IP packet and annotate its version, header length, total length, TTL, protocol, and checksum fields; compute one header checksum by hand.
- **Checkable output:** An annotated IPv4 header capture and a fragmentation calculation for a packet larger than the MTU.

### Week 6: The network layer, control plane

- **Topic:** Link-state and distance-vector routing, OSPF, BGP, and SDN.
- **Practice:** Read Chapter 5 and watch the lectures. Run Dijkstra and distance-vector updates by hand on a five-node graph, then compare the resulting next-hop tables.
- **Checkable output:** Both routing tables with every iteration shown, and a short explanation of count-to-infinity and how split horizon or poisoned reverse changes convergence.

### Week 7: The link layer

- **Topic:** Error detection and correction, multiple access, Ethernet, switches, ARP, and VLANs.
- **Practice:** Read Chapter 6 and watch the lectures. Calculate a CRC for a short frame, then capture ARP traffic on a local network and record the switch's source-address learning behavior.
- **Checkable output:** Worked CRC bits, an annotated ARP request/reply capture, and a switch forwarding table built from observed source MAC addresses.

### Week 8: Wireless, security, and review

- **Topic:** 802.11 wireless LANs, cellular networks, mobility, network security, and comprehensive review.
- **Practice:** Read Chapters 7 and 8, watch the remaining lectures, and revisit the textbook review questions and problems across all chapters. Summarize the protection provided by TLS and IPsec.
- **Checkable output:** A comparison table of wireless and cellular access mechanisms, a TLS handshake summary, and a set of corrected textbook exercises used for self-checking.

## Projects and Practice

The public course page and Bilibili description do not include official programming assignments, a project repository, or an official grading scheme. Everything in this section is therefore self-designed practice rather than official course work.

### Self-designed packet capture exercise

- **Steps:** Use `tcpdump -i any -w capture.pcap` or Wireshark to capture a DNS lookup followed by an HTTP request. Open the capture and label the actual link-layer header (SLL or SLL2 for Linux `any`), then label the IP, UDP/TCP, and application fields. Compare the observed TCP handshake and teardown with Chapter 3.
- **Check:** Every labeled field should match the packet bytes in the capture, and the TCP flags and sequence numbers should correspond to the textbook state machine. State whether retransmissions or duplicate ACKs appear. If one appears, cite its packet number and sequence/ACK values; if neither appears, report that neither was observed. In the textbook's `http-wireshark-trace4-1.pcapng`, the HTTP 200 flow on port 55027 has 10 packets, no overlapping sequence ranges, and no repeated pure ACKs.
- **Pitfalls:** HTTPS traffic is encrypted, so choose an HTTP endpoint or use the textbook's protocol structure for TLS; VPNs and proxies replace the visible endpoints; filters must be applied before capture when the link is busy.

### Self-designed routing calculation

- **Steps:** Take a six-node topology from the Chapter 5 exercises, compute link-state shortest paths and distance-vector tables by hand, then simulate a link failure and repeat. Set a finite infinity metric for distance vector, such as 16 hops in RIP, and cap metrics at that limit. Compare split horizon and poisoned reverse on a two-node loop.
- **Check:** Dijkstra distances and the final next-hop tables must agree with the converged distance-vector result for reachable destinations. In the count-to-infinity trace, mark the destination unreachable when its metric reaches that limit.
- **Pitfalls:** Tie-breaking rules change which next hop appears in a table, so record the convention first; link-state and distance-vector tables describe different information, and mixing them produces inconsistent answers.

### Self-designed congestion-control worksheet

- **Steps:** Starting from cwnd = 1 MSS and ssthresh = 8 MSS, step through slow start, congestion avoidance, a timeout, and fast recovery using the textbook's Reno rules. Plot cwnd against transmission rounds and mark each event.
- **Check:** The plotted curve should agree with the hand calculations and with the Chapter 3 rules for fast retransmit and fast recovery; explain why the sawtooth differs after a timeout versus three duplicate ACKs.
- **Pitfalls:** Confusing ssthresh with the current cwnd, or forgetting that cwnd resets on timeout but roughly halves on fast recovery, produces an incorrect curve.

## Resources

- Course Website: <http://staff.ustc.edu.cn/~qzheng/teaching.html>
- Recordings: <https://www.bilibili.com/video/BV1JV411t7ow/>
- Slides: <http://staff.ustc.edu.cn/~qzheng/cn.zip>
- Textbook: *Computer Networking: A Top-Down Approach, 7th Edition* (Kurose and Ross, Mechanical Industry Press, 2016)
- The Bilibili description also links to 2020 and 2025 versions of the lecture PDFs through Quark cloud drive; those links are third-party file shares and may require an account.
