# Village of Clarity

Role-aware change communication for a fictional, women-led fashion company. The Node.js server has no package dependencies; the walkable 3D village loads the pinned Three.js 0.187.0 browser module from jsDelivr, so a connection to that CDN is needed when opening the app.

## Run locally

Requires Node.js 22 or newer.

```bash
node server.js
```

Open http://localhost:3000. Use the profile selector in the top-right to switch between employee, department approver and admin demo profiles. Data is stored in `data/runtime.json` and seeded on first start. Set `DATA_PATH` to choose another location.

Explore the village with W/S to move forward or back, A/D to strafe, and the left/right arrow keys to turn. Drag on the 3D view to look around. Click a department house to walk to its noticeboard. Use the door or E to enter, and the interior controls to read changes or leave. Touch controls and a department selector are also available.

Run the API flow and permission checks with:

```bash
node --test
```

## Railway

Deploy this GitHub repository as a Node.js service. Railway will use `node server.js` as the start command. To retain demo changes across restarts, attach a Railway volume mounted at `/data` and set `DATA_PATH=/data/runtime.json` in the service variables. The service includes a `/health` endpoint.

## Prototype limits

- All users and company information are fictional. The profile selector simulates roles; it is not authentication. Do not use real employee information or deploy this as an employee service.
- Demo state is stored as a JSON file in one Node process. For genuine multi-user use, replace it with a managed database and real authentication/authorization.
- The short versions are sample/template summaries, not AI output. No paid AI API is called. The interface supports German and English; sample posts include both languages. New posts may include either or both languages, and show the original if a translation is missing.
- Teams delivery and calendar booking are not connected. Digest preferences, urgent notices and meeting requests are shown in the app.
- The demo data can be reset by stopping the service and deleting `data/runtime.json`.

## Security

No secrets or API keys are needed. If a provider key is added later, keep it in Railway service variables or a local untracked environment file, never in source code or GitHub. Keep all test data fictional and collect consent before any user research.
