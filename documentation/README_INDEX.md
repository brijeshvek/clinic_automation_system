# NEXVORA — Individual Markdown Documentation

This package contains the available project Markdown files as separate documents.
The original directory structure is preserved. The combined master document is intentionally excluded.

## Files
- `Clinic_Single_Clinic_Production_API_Design.md`
- `Clinic_Single_Clinic_Production_Database_Design.md`
- `General_Clinic_Automation_Complete_Database_Design.md`
- `General_Clinic_Automation_PRD_v1.md`
- `General_Clinic_Automation_System_Architecture.md`
- `General_Clinic_Automation_UI_UX_Guide.md`
- `NEXVORA_Complete_Implementation_Documentation.md`
- `NEXVORA_NextJS_Odoo19_Website_Architecture_Requirements.md`
- `NEXVORA_Odoo_Documentation/NEXVORA_Odoo_API_Design.md`
- `NEXVORA_Odoo_Documentation/NEXVORA_Odoo_Database_Design.md`
- `NEXVORA_Odoo_Documentation/NEXVORA_Odoo_PostgreSQL_Database_Design.md`
- `NEXVORA_Odoo_Documentation/NEXVORA_Odoo_System_Architecture.md`
- `nexvora-api/README.md`

## Architecture note

The current target architecture is Next.js for the Public Website and Patient Portal,
Odoo 19 for Clinic ERP, custom versioned REST APIs for integration, and PostgreSQL
managed through Odoo. Older NestJS/standalone PostgreSQL documents are retained as
legacy/reference material and must not override the current Odoo 19 architecture.
