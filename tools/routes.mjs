// Every old *.html address gets a copy of the built page, so links and bookmarks keep working.
import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
const routes = ["/about-us.html", "/sap-hana.html", "/sap-fiori.html", "/sap-cloud-platform.html", "/sap-mobility.html", "/mobile-infrastructure.html", "/sap-ecc.html", "/sap-hana-analytics.html", "/consulting-and-support.html", "/product-development-engineering.html", "/bpo-services.html", "/staffing.html", "/corporate-training.html", "/hire-train-and-deploy.html", "/artificial-intelligence.html", "/blockchain.html", "/cybersecurity.html", "/cloud-computing.html", "/partnership.html", "/clients.html", "/careers.html", "/contact-us.html", "/our-services.html", "/blog.html", "/our-expertise.html", "/insights.html"];
const shell = await readFile('dist/index.html', 'utf8');
for (const route of [...routes, '/404.html']) await writeFile(path.join('dist', route), shell);
console.log('wrote', routes.length + 1, 'route pages');
