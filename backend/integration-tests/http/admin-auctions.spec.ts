import { medusaIntegrationTestRunner } from "@medusajs/test-utils"
const { Client } = require("pg")
const jwt = require("jsonwebtoken")

jest.setTimeout(120 * 1000)

const JWT_SECRET = process.env.JWT_SECRET || "supersecret"

const PRODUCT_ID = "prod_fix001"
const SELLER_ID = "sel_fix001"
const AUCTION_SHIPPED_ID = "auc_fix_shipped"
const AUCTION_LIVE_ID = "auc_fix_live"
const ENTRY_FEE_ID = "efp_fix001"
const BID_ID = "bid_fix001"
const BILLING_ID = "vbp_fix001"

medusaIntegrationTestRunner({
  inApp: true,
  disableAutoTeardown: true,
  env: {},
  testSuite: ({ api, dbConfig, getContainer }) => {
    let db: any
    let token: string

    beforeAll(async () => {
      db = new Client({ connectionString: dbConfig.clientUrl })
      await db.connect()
      token = jwt.sign(
        {
          actor_id: "user_fix001",
          actor_type: "user",
          auth_identity_id: "authid_fix001",
          app_metadata: { user_id: "user_fix001" },
          user_metadata: {},
        },
        JWT_SECRET,
        { expiresIn: "1h" }
      )

      const now = Date.now()
      const past = new Date(now - 3600 * 1000).toISOString()
      const future = new Date(now + 3600 * 1000).toISOString()
      const shippedAt = new Date(now - 600 * 1000).toISOString()
      const deadlineAt = new Date(now - 1200 * 1000).toISOString()

      await db.query(
        `INSERT INTO product (id, title, handle) VALUES ($1, $2, $3)`,
        [PRODUCT_ID, "Fix Product", "fix-product"]
      )
      await db.query(
        `INSERT INTO seller (id, name, handle, email) VALUES ($1, $2, $3, $4)`,
        [SELLER_ID, "Fix Seller", "fix-seller", "seller@example.test"]
      )
      await db.query(
        `INSERT INTO vendor_billing_profile (id, seller_id, base_listing_free)
         VALUES ($1, $2, true)`,
        [BILLING_ID, SELLER_ID]
      )
      await db.query(
        `INSERT INTO auction
           (id, product_id, seller_id, status, starting_price, entry_fee,
            starts_at, ends_at, original_ends_at, payment_arrangement,
            winner_customer_id, winner_deadline_at, shipped_at)
         VALUES
           ($1, $3, $4, 'shipped', 5000, 100, $5, $6, $6, 'prepaid', 'cus_fix001', $7, $8),
           ($2, $3, $4, 'live', 1000, 100, $5, $6, $6, 'prepaid', NULL, NULL, NULL)`,
        [
          AUCTION_SHIPPED_ID,
          AUCTION_LIVE_ID,
          PRODUCT_ID,
          SELLER_ID,
          past,
          future,
          deadlineAt,
          shippedAt,
        ]
      )
      await db.query(
        `INSERT INTO bid (id, auction_id, customer_id, amount, idempotency_key)
         VALUES ($1, $2, $3, 5500, $4)`,
        [BID_ID, AUCTION_SHIPPED_ID, "cus_fix001", "idem_fix001"]
      )
      await db.query(
        `INSERT INTO entry_fee_payment
           (id, auction_id, customer_id, amount, vat_amount, status)
         VALUES ($1, $2, $3, 100, 12, 'pending_confirmation')`,
        [ENTRY_FEE_ID, AUCTION_SHIPPED_ID, "cus_fix001"]
      )
      await db.query(
        `INSERT INTO tier_purchase
           (id, seller_id, product_id, tier, duration_kind, price, status, starts_at, ends_at, assigned_by)
         VALUES ('tpur_fix001', $1, $2, 2, '7d', 500, 'active', $3, $4, 'owner')`,
        [SELLER_ID, PRODUCT_ID, past, future]
      )
      await db.end()
    })


    const request = (url: string, authed = false) =>
      api.get(url, {
        headers: authed ? { authorization: `Bearer ${token}` } : {},
        validateStatus: () => true,
      })

    describe("GET /admin/auctions", () => {
      it("rejects unauthenticated requests with 401", async () => {
        const res = await request("/admin/auctions")
        expect(res.status).toEqual(401)
      })

      it("returns all statuses with pagination and joined fields", async () => {
        const res = await request("/admin/auctions?limit=10&offset=0", true)
        expect(res.status).toEqual(200)
        expect(Array.isArray(res.data.auctions)).toBe(true)
        expect(res.data.count).toBe(2)
        expect(res.data.limit).toBe(10)
        expect(res.data.offset).toBe(0)

        const shipped = res.data.auctions.find(
          (a: any) => a.id === AUCTION_SHIPPED_ID
        )
        expect(shipped).toBeDefined()
        expect(shipped).toMatchObject({
          product_id: PRODUCT_ID,
          product_title: "Fix Product",
          seller_id: SELLER_ID,
          seller_name: "Fix Seller",
          status: "shipped",
          starting_price: 5000,
          current_price: 5500,
          bid_count: 1,
          winner_customer_id: "cus_fix001",
          tier: 2,
        })
        expect(shipped.winner_deadline_at).toBeTruthy()
        expect(shipped.shipped_at).toBeTruthy()

        const live = res.data.auctions.find((a: any) => a.id === AUCTION_LIVE_ID)
        expect(live).toBeDefined()
        expect(live.status).toBe("live")
        expect(live.winner_customer_id).toBeNull()
        expect(live.shipped_at).toBeNull()
        expect(live.current_price).toBe(1000)
        expect(live.bid_count).toBe(0)
      })

      it("filters by status", async () => {
        const res = await request("/admin/auctions?status=shipped", true)
        expect(res.status).toEqual(200)
        expect(res.data.count).toBe(1)
        expect(res.data.auctions).toHaveLength(1)
        expect(res.data.auctions[0].id).toBe(AUCTION_SHIPPED_ID)
      })

      it("paginates with limit and offset", async () => {
        const res = await request("/admin/auctions?limit=1&offset=1", true)
        expect(res.status).toEqual(200)
        expect(res.data.count).toBe(2)
        expect(res.data.limit).toBe(1)
        expect(res.data.offset).toBe(1)
        expect(res.data.auctions).toHaveLength(1)
      })
    })

    describe("GET /admin/vendor-billing", () => {
      it("rejects unauthenticated requests with 401", async () => {
        const res = await request("/admin/vendor-billing")
        expect(res.status).toEqual(401)
      })

      it("returns sellers with billing profiles", async () => {
        const res = await request("/admin/vendor-billing?limit=10&offset=0", true)
        expect(res.status).toEqual(200)
        expect(Array.isArray(res.data.vendors)).toBe(true)
        expect(res.data.count).toBe(1)
        expect(res.data.limit).toBe(10)
        expect(res.data.offset).toBe(0)

        const vendor = res.data.vendors[0]
        expect(vendor).toMatchObject({
          seller_id: SELLER_ID,
          name: "Fix Seller",
          email: "seller@example.test",
        })
        expect(vendor.billing_profile).toMatchObject({
          id: BILLING_ID,
          seller_id: SELLER_ID,
          base_listing_free: true,
        })
      })
    })

    describe("GET /admin/entry-fee-payments", () => {
      it("rejects unauthenticated requests with 401", async () => {
        const res = await request("/admin/entry-fee-payments")
        expect(res.status).toEqual(401)
      })

      it("includes product title and product id", async () => {
        const res = await request("/admin/entry-fee-payments?limit=10", true)
        expect(res.status).toEqual(200)
        expect(Array.isArray(res.data.entry_fee_payments)).toBe(true)
        expect(res.data.count).toBe(1)
        expect(res.data.limit).toBe(10)
        expect(res.data.offset).toBe(0)

        const payment = res.data.entry_fee_payments[0]
        expect(payment).toMatchObject({
          id: ENTRY_FEE_ID,
          auction_id: AUCTION_SHIPPED_ID,
          product_id: PRODUCT_ID,
          product_title: "Fix Product",
          amount: 100,
          vat_amount: 12,
        })
      })
    })

    describe("Store auction serializer", () => {
      it("includes shipped_at and bid history", async () => {
        const container = getContainer()
        const auctionService: any = container.resolve("auction")
        const { auction } = await auctionService.getStoreAuctionDetail({
          auction_id: AUCTION_SHIPPED_ID,
        })
        expect(auction.shipped_at).toBeTruthy()
        expect(auction.bid_count).toBe(1)
        expect(auction.bids).toHaveLength(1)
        expect(auction.bids[0]).toMatchObject({
          id: BID_ID,
          amount: 5500,
        })
      })
    })
  },
})
