---
title: Data Engineering, ETL & Snowflake
date: 2026-08-15
featured: true
category: professional
tags: [pyspark, snowflake, aws s3, sql, data quality]
summary: "Led batch ETL for an ETF and fund-processing platform: SQL, Python and PySpark ingestion and transformation, S3-to-Snowflake loading with COPY INTO, incremental MERGE, data-quality checks, reconciliation and dimensional modeling."
role: "Project lead and hands-on data engineer"
org: "BNY"
year_label: "BNY, 2023–present (individual project dates not specified)"
year_short: "2023–now"
highlights:
  - { value: "2", label: "related workflows: source → staging, and S3 → Snowflake" }
  - { value: "PySpark", label: "DataFrame filtering, joins, standardizing, aggregation" }
  - { value: "MERGE", label: "incremental loading of new and changed records" }
  - { value: "Star schema", label: "fact and dimension modeling for reporting" }
diagrams:
  wfa:
    caption: "Workflow A: source to staging and transformation. Database and file data move into staging, then SQL and PySpark prepare it."
    rows:
      - [ { t: "Source", d: "databases / files" }, { t: "Ingest", d: "SQL + Python" }, { t: "Stage", d: "structured data" }, { t: "Transform", d: "PySpark / SQL" }, { t: "Serve", d: "target tables" } ]
  wfb:
    caption: "Workflow B: S3 to Snowflake. Files are staged and loaded with COPY INTO, then prepared and validated with SQL. The two workflows are related but separate."
    rows:
      - [ { t: "AWS S3", d: "source files" }, { t: "Stage", d: "Snowflake access" }, { t: "COPY INTO", d: "load table" }, { t: "SQL", d: "transform / check" }, { t: "Serve", d: "downstream use" } ]
  lifecycle:
    caption: "The delivery lifecycle I led. It repeats when an upstream field or a downstream reporting need changes."
    rows:
      - [ { t: "1. Understand", d: "purpose, owners, consumers" }, { t: "2. Map", d: "fields, keys, rules, grain" }, { t: "3. Ingest", d: "extract into staging" }, { t: "4. Transform", d: "clean, join, aggregate" } ]
      - [ { t: "5. Load", d: "full or incremental" }, { t: "6. Validate", d: "quality + reconciliation" }, { t: "7. Release", d: "review, test, promote" }, { t: "8. Operate", d: "monitor, rerun, hand over" } ]
  pyspark:
    caption: "A typical PySpark DataFrame transformation sequence."
    rows:
      - [ { t: "Read", d: "source records" }, { t: "Clean", d: "types + filters" }, { t: "Join", d: "related data" }, { t: "Aggregate", d: "required grain" }, { t: "Write", d: "target data" } ]
  s3:
    caption: "S3-to-Snowflake file loading, step by step."
    rows:
      - [ { t: "AWS S3", d: "source objects" }, { t: "Stage", d: "path + access" }, { t: "COPY", d: "load data" }, { t: "Staging", d: "raw records" }, { t: "SQL", d: "check / prepare" } ]
  merge:
    caption: "Incremental processing. The watermark advances only after the load and required validation succeed. This helps prevent gaps after failed runs; late-arriving records, shared timestamps, partial writes and reruns still need explicit handling."
    rows:
      - [ { t: "New / changed rows", d: "stage + deduplicate" }, { t: "Match target", d: "business key" }, { t: "Apply changes", d: "update or insert" }, { t: "Validate + checkpoint", d: "reconcile, then advance" } ]
  star:
    type: fanout
    caption: "An illustrative star schema. The entity names are examples, not BNY tables. The fact table's grain is decided first."
    root: { t: "Fact transaction", d: "fund + security + date + status keys" }
    nodes:
      - { t: "Fund dimension", d: "descriptive attributes" }
      - { t: "Security dimension", d: "descriptive attributes" }
      - { t: "Date dimension", d: "descriptive attributes" }
      - { t: "Status dimension", d: "descriptive attributes" }
  recon:
    type: compare
    caption: "How a batch has to balance. The values are an invented example, not BNY metrics: 1,000 source rows = 980 accepted + 20 rejected."
    bars:
      - { label: "Source rows", value: "1,000", pct: 100, tone: base }
      - { label: "Accepted", value: "980", pct: 98, tone: target }
      - { label: "Rejected", value: "20", pct: 2, tone: hi }
  release:
    caption: "How data-pipeline changes were delivered. The exact pipeline and approvals varied by change."
    rows:
      - [ { t: "Git", d: "change + review" }, { t: "Build", d: "CI checks" }, { t: "Test", d: "data validation" }, { t: "UAT", d: "consumer checks" }, { t: "Prod", d: "monitor + handoff" } ]
  incident:
    caption: "How I respond to a pipeline failure or a data discrepancy."
    rows:
      - [ { t: "Detect", d: "alert / mismatch" }, { t: "Triage", d: "batch + logs" }, { t: "Isolate", d: "source / target" }, { t: "Recover", d: "safe rerun" }, { t: "Verify", d: "reconcile" } ]
---

ETF and fund-processing data feeds reporting, operational processes and reconciliation, so downstream teams need it **organized, traceable and correct**. I led data-engineering work that moved structured records from source databases and files into staging and target tables. I used **SQL, Python and PySpark** to prepare the data, **AWS S3 and Snowflake** for file loading, **incremental MERGE** logic, and **data-quality checks and reconciliation** to make the results dependable.

## What I led

- Translating business and reporting requirements into **source-to-target mappings**, data rules and target structures
- **Ingestion** from structured databases and files into staging tables
- **PySpark** transformations to clean, filter, join and aggregate source data
- **S3 → Snowflake** loading with stages and `COPY INTO`, reviewing load results and investigating exceptions
- **Incremental loading** with SQL `MERGE` for new and changed records
- **Quality checks, reconciliation**, logging and error handling
- Releases, validation and operational handover with developers, DBAs, QA and support

## Architecture: two related workflows

{% include diagram.html id="wfa" %}

{% include diagram.html id="wfb" %}

| Layer | Role | Tools |
|---|---|---|
| Source | Operational database or structured file data | SQL Server, source systems, files |
| Ingestion | Extract and move the required data | SQL, Python, batch jobs |
| Staging | Hold incoming data for validation and transformation | Staging tables; S3 / Snowflake stages |
| Transformation | Filters, joins, standardization, aggregation | PySpark DataFrames, SQL |
| Target / serving | Data organized for reporting, reconciliation or operations | Snowflake / target tables |
| Operations | Track errors, reconcile, support handover | SQL checks, logging, scheduling |

## The delivery lifecycle

{% include diagram.html id="lifecycle" %}

## Extraction and staging

Staging gives incoming data a controlled place to sit before business logic is applied. That makes it easier to isolate source problems, check completeness, and compare what arrived with what was finally loaded.

```sql
SELECT order_id, fund_id, security_id,
       status, amount, last_updated_at
FROM source_orders
WHERE last_updated_at >= :window_start
  AND last_updated_at <  :window_end;
```

A **start-inclusive, end-exclusive** window makes adjacent runs easy to reason about. **The watermark advances only after the load and required validation succeed.** This helps prevent gaps after failed runs. Late-arriving records, shared timestamps, partial writes and reruns still need explicit handling, so the watermark is one control among several, not a guarantee that nothing can be missed. *(This and the other code samples on this page use illustrative names and schemas.)*

## Source-to-target mapping

The mapping is the contract between the source team, the engineer and the people validating the result.

| Source field | Target field | Rule |
|---|---|---|
| `order_id` | `order_id` | Keep the business identifier; flag missing values |
| `fund_code` | `fund_key` | Map to the fund reference |
| `security_code` | `security_key` | Match the agreed security ID, or flag as unmatched |
| `gross_amount` | `amount` | Convert to a defined decimal precision and scale |
| `event_time` | `event_timestamp` | Parse and normalize to the agreed time zone |
| `status_code` | `status` | Translate permitted codes to target values |
| batch metadata | `batch_id` | Tie each record to a traceable processing run |

## PySpark transformations

{% include diagram.html id="pyspark" %}

```python
from pyspark.sql import functions as F

clean_orders = (
    orders
    .filter(F.col("order_id").isNotNull())
    .filter(F.col("fund_code").isNotNull())
    .withColumn("fund_code", F.upper(F.trim("fund_code")))
    .withColumn("amount", F.col("amount").cast("decimal(18,2)"))
)

prepared = clean_orders.join(
    fund_reference.select("fund_code", "fund_key"),
    on="fund_code", how="left",
)
```

**Correctness depends on grain and join cardinality.** A many-to-many join can quietly multiply rows. Casts need care too: **depending on Spark's configuration, an invalid cast can return null or raise an exception** (for example, when ANSI mode is enabled). The pipeline needs to validate the input and handle the configured behavior. I check row counts before and after joins, and treat unexpected nulls from a cast as exceptions to investigate, not valid data.

**Deduplication with deterministic ordering:** when several versions of one record arrive, a simple `dropDuplicates` isn't enough. The pipeline needs the *latest* version, chosen with a real tie-breaker:

```python
from pyspark.sql import Window, functions as F

w = (Window.partitionBy("order_id")
     .orderBy(F.col("last_updated_at").desc(),
              F.col("source_sequence").desc()))

latest = (prepared
          .withColumn("rn", F.row_number().over(w))
          .filter(F.col("rn") == 1)
          .drop("rn"))
```

## AWS S3 → Snowflake

{% include diagram.html id="s3" %}

```sql
COPY INTO staging_orders
FROM @finance_stage/orders/
FILE_FORMAT = (TYPE = CSV SKIP_HEADER = 1)
ON_ERROR = CONTINUE;
```

With `ON_ERROR = CONTINUE`, COPY loads the valid rows and rejects the invalid ones, so **a "successful" statement can hide a partial load**. I review the COPY results and rejected records before treating a batch as complete. The questions I settle for each feed are: which files belong to this batch, the expected format and encoding, which role can read the stage and write the table, and how failed, partial or already-processed files are identified.

## Incremental MERGE

{% include diagram.html id="merge" %}

```sql
MERGE INTO target_orders AS t
USING (
    SELECT order_id, amount, last_updated_at, source_sequence
    FROM staging_orders
    QUALIFY ROW_NUMBER() OVER (
        PARTITION BY order_id
        ORDER BY last_updated_at DESC, source_sequence DESC
    ) = 1
) AS s
ON t.order_id = s.order_id
WHEN MATCHED AND (
        t.last_updated_at IS NULL
     OR s.last_updated_at > t.last_updated_at
     OR (s.last_updated_at = t.last_updated_at
         AND s.source_sequence > t.source_sequence))
  THEN UPDATE SET amount          = s.amount,
                  last_updated_at = s.last_updated_at,
                  source_sequence = s.source_sequence
WHEN NOT MATCHED THEN INSERT (order_id, amount, last_updated_at, source_sequence)
  VALUES (s.order_id, s.amount, s.last_updated_at, s.source_sequence);
```

This keeps **one source row per key** and updates the target only when the source change is newer. The target retains `source_sequence` so that two changes with the **same timestamp** are still ordered: the later sequence wins. The example assumes `source_sequence` is non-null and increases for each change to a given key. If the source can't provide that guarantee, equal-timestamp changes need other ordering or change-detection logic.

Without deduplication, several source rows matching one target row can make the result unpredictable. MERGE helps prevent duplicate outcomes, but **it isn't a blanket guarantee of idempotency**. It also doesn't handle deletes, or late changes that arrive after the watermark has advanced, unless the pipeline adds logic for them. Reruns still need to be checked against the real target state.

| Approach | Helps when | Watch out for |
|---|---|---|
| Full load | Small datasets or well-controlled replacement | Resource use, refresh window, target availability |
| Incremental | Large or frequently changing data | Change detection, late data, reruns, deletes |

## Data quality & reconciliation

| Dimension | What I check | Example |
|---|---|---|
| Completeness | Required records and fields are present | Order ID and fund code are not null |
| Validity | Values match the agreed format and domain | Status is in the approved list |
| Uniqueness | Records satisfy the key rules | No duplicate current row per business key |
| Consistency | Related fields agree across systems | Fund ID maps to the expected fund |
| Timeliness | Data arrives within the processing window | The batch is ready before the downstream run |
| Integrity | References stay valid | Security key resolves to an approved record |

{% include diagram.html id="recon" %}

Reconciliation compares **the same batch, window, filters and grain** on both sides. I compare:
- row counts after expected exclusions
- business keys missing from the target, and unexpected target-only rows
- control totals such as summed amounts, where they're meaningful
- field-level values for sampled records
- rejected and duplicate counts

Equal sums can hide offsetting errors, so key-level checks matter.

## Data modeling

{% include diagram.html id="star" %}

I designed staging and target tables with their keys and relationships, and contributed to **fact and dimension models**. Every model starts with the **grain**: exactly what one row represents. Facts hold measurable events at that grain, dimensions hold descriptive context, and source identifiers are kept for traceability and reconciliation.

## Operations: errors, performance, scheduling

**Error handling and logging.** Batch logs record the run ID, source and target, stage, input, output and rejected counts, error category and a link to the job or query. That makes failures traceable without exposing sensitive values.

**Snowflake performance.** I used **query history and query profiles** to see where time went: weak filters and pruning, joins that multiply rows, aggregations at the wrong grain, or warehouse and concurrency limits. Snowflake isn't SQL Server, so index-style tuning doesn't carry over; I look at query shape, data volume and pruning instead.

**Scheduling and monitoring.** The work sat inside a broader **Control-M** environment. I watched for missing or late source data, unexpected counts, rejected rows, partial COPY loads, slow transformations and stale checkpoints.

## Release & troubleshooting

{% include diagram.html id="release" %}

{% include diagram.html id="incident" %}

**Example scenarios:**
- **Count mismatch:** compare source, stage, accepted, rejected and target counts for the same batch and window, and check whether a filter or duplicate rule explains the gap.
- **Rejected rows in a Snowflake load:** inspect the COPY output, find the files and fields involved, decide whether the table holds a partial load, agree on reprocessing with the data owner, then reconcile.
- **Unexpected duplicates:** compare business keys and change-ordering fields, and check whether a join or rerun produced extra candidates.

## Outcome

The project gave ingestion, preparation and validation a consistent structure. Staging, SQL and PySpark transformations, quality rules, reconciliation and documentation made the data **traceable and easier to support**, and MERGE meant every run no longer had to rebuild the whole target. I don't quote runtime or volume figures, because no measured baseline was recorded.

## Stack

SQL · Python · PySpark · AWS S3 · Snowflake (stages, COPY INTO, MERGE, query profile) · SQL Server · Control-M · GitLab CI/CD
