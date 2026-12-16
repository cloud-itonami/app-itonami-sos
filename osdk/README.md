<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sos — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sos-v1`
- **Display Name**: Itonami SOS Scaffold Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiSosScaffoldToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiSosScaffoldToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ScaffoldArtifact` (PK: `entityId`) — A tracked file or component extracted from the upstream etzhayyim/root repository during scaffold generation.
- `CustodyRecord` (PK: `entityId`) — An immutable record binding a scaffold artifact to a specific custody state and validation digest.
- `MigrationEntry` (PK: `entityId`) — A record tracking allowed additions or changes permitted by migration.edn during scaffold extraction.
- `VerificationCheck` (PK: `entityId`) — A machine-executable documentation or custody verification step run via verify-docs-claims.cljk.
- `SvelteComponent` (PK: `entityId`) — A Svelte frontend component tracked within the appview scaffold, representing the visualisation layer.
- `BlueprintDefinition` (PK: `entityId`) — Top-level blueprint metadata from blueprint.edn defining the domain classification and ISIC code.
