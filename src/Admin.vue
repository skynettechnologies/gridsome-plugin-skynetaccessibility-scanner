<template>
  <div :style="elementStyle">
    <div>
      <meta content="" name="description" />
      <link href="" rel="mask-icon" />
      <meta content="width" name="MobileOptimized" />
      <meta content="true" name="HandheldFriendly" />
      <meta content="width=device-width, initial-scale=1, shrink-to-fit=no" name="viewport" />
      <meta content="ie=edge" httpEquiv="x-ua-compatible" />
      <link href="https://www.skynettechnologies.com/sites/default/files/favicon_0.webp" rel="icon" type="image/png" />
      <link rel="stylesheet" type="text/css"
        href="https://strapi.skynettechnologies.us/scanning-and-monitoring-app.css" />

      <!-- Loading Spinner -->
      <div v-if="loading" class="loader-container">
        <div class="loader"></div>
      </div>

      <!-- Error Message -->
      <div v-else-if="error" class="error-message">{{ error }}</div>

      <!-- Main Content -->
      <div v-else>
        <!-- Section 1 -->
        <div v-show="showSection1" id="section1">
          <a class="visually-hidden focusable skip-link" href="#main-content"></a>
          <div class="dialog-off-canvas-main-canvas" data-off-canvas-main-canvas="">
            <div id="page-wrapper">
              <div id="page">
                <div class="layout-main-wrapper clearfix" id="main-wrapper">
                  <div class="container" id="main">
                    <div class="row row-offcanvas row-offcanvas-left clearfix">
                      <main class="main-content col" id="content" role="main">
                        <section class="section">
                          <div id="main-content" tabindex="-1" />
                          <div class="block block-system block-system-main-block" id="block-skynettechnologies-content">
                            <div class="content">
                              <article class="node node--type-page node--view-mode-full clearfix"
                                data-history-node-id="529">
                                <div class="node__content clearfix">
                                  <div class="scanning-monitoring-app">
                                    <div class="scans">
                                      <p class="title">My Scans</p>
                                      <section class="status">
                                        <div class="page-background" />
                                        <div class="status-card">
                                          <span class="status-title">Sitemap</span>
                                          <span class="status-value" :class="{
                                            'status-paused': data.is_expired,
                                            'status-progress': data.url_scan_status < 2
                                          }">
                                            <template v-if="data.is_expired">
                                              Scanning Paused
                                            </template>
                                            <template v-else-if="data.url_scan_status < 2">
                                              Generating Sitemap
                                            </template>
                                            <template v-else-if="data.url_scan_status === 2">
                                              <a style="color: black; font-weight: 700;" :href="data.dashboard_link"
                                                target="_blank" rel="noopener noreferrer">
                                                <span style="font-size: 40px;">{{ data.total_pages }}</span> Pages
                                              </a>
                                            </template>
                                          </span>
                                        </div>
                                        <div class="status-card">
                                          <span class="status-title">Scan Score</span>
                                          <span v-if="data.is_expired" class="status-value status-inactive">N/A</span>
                                          <span v-else-if="(data.scan_violation_total ?? 0) === 0"
                                            class="status-value status-inactive">N/A</span>
                                          <span v-else class="status-value status-progress" style="cursor: pointer;"
                                            @click="showDetails">
                                            {{ data.success_percentage ?? 0 }}%
                                            <div class="progress-bar">
                                              <div class="progress-fill"
                                                :style="{ width: data.success_percentage + '%' }"></div>
                                            </div>
                                            <div class="violations">
                                              Violations:
                                              <span class="status-value" style="font-size: 15px;">
                                                {{ data.total_fail_sum ?? 0 }}
                                              </span>
                                            </div>
                                          </span>
                                        </div>
                                        <div class="status-card">
                                          <span class="status-title">Last Scanned</span>
                                          <span v-if="(data.url_scan_status ?? 0) < 2 || (data.scan_status ?? 0) === 0"
                                            class="status-value status-inactive">
                                            <img src="/not-shared.svg" alt="" title="Not Started" />
                                            Not Started
                                          </span>
                                          <span
                                            v-else-if="(data.scan_status ?? 0) === 1 || (data.scan_status ?? 0) === 2"
                                            class="status-value status-inactive">
                                            <img src="/not-shared.svg" alt="" title="Scanning in process" />
                                            Scanning<br />
                                            {{ data.total_scan_pages ?? 0 }}/{{ data.total_selected_pages ?? 0 }}
                                          </span>
                                          <span v-else-if="(data.scan_status ?? 0) === 3"
                                            class="status-value status-active">
                                            {{ data.total_scan_pages ?? 0 }} Pages<br />
                                            {{ formattedLastScanDate }}
                                          </span>
                                        </div>
                                      </section>
                                      <hr class="divider" />
                                      <section class="plan">
                                        <div class="page-background" />
                                        <div class="plan-info">
                                          <div class="plans-left">
                                            <span class="plan-type free">
                                              <div class="icon-circle">
                                                <img src="https://sanity.skynettechnologies.us/assets/images/round.svg" alt="" height="20" width="20" />
                                              </div>
                                              <span>
                                                <template v-if="isExpired">
                                                  <span style="color: #9F0000; font-weight: 700;">
                                                    Your Plan has Expired
                                                  </span>
                                                </template>
                                                <template v-else-if="data.is_trial_period === 1">
                                                  Free Plan
                                                </template>
                                                <template v-else>
                                                  {{ data.package_name }} Plan
                                                </template>
                                              </span>
                                              <span class="plan-desc">
                                                <ul>
                                                  <li v-if="!isExpired">Scan up to {{ data.page_views }} Pages</li>
                                                </ul>
                                              </span>
                                              <span class="plan-badge">Current Plan</span>
                                            </span>
                                          </div>
                                          <div class="plans-right">
                                            <span class="plan-renewal">
                                              {{ isExpired ? "Expired on: " : "Renews on: " }}
                                              <strong>{{ formattedEndDate }}</strong>
                                            </span>
                                            <button class="cancel-btn"
                                              :style="{ backgroundColor: isExpired ? '#420083' : undefined, color: isExpired ? '#fff' : undefined }"
                                              @click="() => window.open(data.dashboard_link, '_blank')">
                                              {{ isExpired ? "Renew Plan" : "Cancel Subscription" }}
                                            </button>
                                          </div>
                                        </div>
                                      </section>
                                      <section class="pricing">
                                        <div class="page-background" />
                                        <div class="billing-toggle">
                                          <span class="label active" id="monthly-label">Pay Monthly</span>
                                          <label class="switch">
                                            <input type="checkbox" id="billing-toggle" v-model="isAnnual" />
                                            <span class="slider"></span>
                                          </label>
                                          <span class="label" id="annual-label">Pay Annually</span>
                                          <span class="save">Save 20%</span>
                                        </div>

                                        <div v-if="!isAnnual" class="monthlyclass">
                                          <div class="pricing-tiers">
                                            <div v-for="(plan, index) in plans" :key="plan.id" class="tier"
                                              :data-plan-id="plan.id" :data-annual-price="plan.price"
                                              :data-monthly-price="plan.monthly_price">
                                              <div class="pricing-top">
                                                <div class="pricing-header">
                                                  <div class="icon-circle">
                                                    <img v-if="index === 0" src="https://sanity.skynettechnologies.us/assets/images/diamond.svg" alt="" height="20"
                                                      width="20" />
                                                    <img v-else-if="index === 1" src="https://sanity.skynettechnologies.us/assets/images/pentagon.svg" alt="" height="20"
                                                      width="20" />
                                                    <img v-else-if="index === 2" src="https://sanity.skynettechnologies.us/assets/images/hexagon.svg" alt="" height="20"
                                                      width="20" />
                                                    <img v-else-if="index === 3" src="https://sanity.skynettechnologies.us/assets/images/hexagon.svg" alt="" height="20"
                                                      width="20" />
                                                  </div>
                                                </div>
                                                <div class="pricing-info">
                                                  <h3 class="tier-title">{{ plan.name }}</h3>
                                                  <p class="tier-pages">{{ plan.page_views }} Pages</p>
                                                </div>
                                              </div>
                                              <hr class="pricing-divider" />
                                              <div class="pricing-body">
                                                <p class="old-price">${{plan.strick_monthly_price}}</p>
                                                <p class="new-price">
                                                  ${{ plan.monthly_price }}
                                                  <span class="per-year">/Monthly</span>
                                                </p>
                                              </div>
                                              <button class="upgrade-btn"
                                                :class="{ 'cancel-btnn': !isExpired && data.final_price === plan.monthly_price }"
                                                @click="handleUpgradeClick(plan.id, isExpired ? 'upgrade' : (data.final_price === plan.monthly_price ? 'cancel' : 'upgrade'), 'M')">
                                                {{ isExpired ? "Upgrade" : (data.final_price === plan.monthly_price ?
                                                "Cancel" : "Upgrade") }}
                                              </button>
                                            </div>
                                          </div>
                                        </div>

                                        <div v-else class="annualclass">
                                          <div class="pricing-tiers">
                                            <div v-for="(plan, index) in plans" :key="plan.id" class="tier"
                                              :data-plan-id="plan.id" :data-annual-price="plan.strick_price"
                                              :data-monthly-price="plan.strick_monthly_price">
                                              <div class="pricing-top">
                                                <div class="pricing-header">
                                                  <div class="icon-circle">
                                                    <img v-if="index === 0" src="https://sanity.skynettechnologies.us/assets/images/diamond.svg" alt="" height="20"
                                                      width="20" />
                                                    <img v-else-if="index === 1" src="https://sanity.skynettechnologies.us/assets/images/pentagon.svg" alt="" height="20"
                                                      width="20" />
                                                    <img v-else-if="index === 2" src="https://sanity.skynettechnologies.us/assets/images/hexagon.svg" alt="" height="20"
                                                      width="20" />
                                                    <img v-else-if="index === 3" src="https://sanity.skynettechnologies.us/assets/images/hexagon.svg" alt="" height="20"
                                                      width="20" />
                                                  </div>
                                                </div>
                                                <div class="pricing-info">
                                                  <h3 class="tier-title">{{ plan.name }}</h3>
                                                  <p class="tier-pages">{{ plan.page_views }} Pages</p>
                                                </div>
                                              </div>
                                              <hr class="pricing-divider" />
                                              <div class="pricing-body">
                                                <p class="old-price">${{plan.strick_price}}</p>
                                                <p class="new-price">
                                                  ${{ plan.price }}
                                                  <span class="per-year">/Year</span>
                                                </p>
                                              </div>
                                              <button class="upgrade-btn"
                                                :class="{ 'cancel-btnn': !isExpired && data.final_price === plan.strick_price }"
                                                @click="handleUpgradeClick(plan.id, isExpired ? 'upgrade' : (data.final_price === plan.strick_price ? 'cancel' : 'upgrade'), 'Y')">
                                                {{ isExpired ? "Upgrade" : (data.final_price === plan.strick_price ?
                                                "Cancel" : "Upgrade") }}
                                              </button>
                                            </div>
                                          </div>
                                        </div>

                                        <p class="pricing-contact">
                                          Are you looking for a custom plan or Enterprise plan? Contact us {{" "}}
                                          <a href="mailto:hello@skynettechnologies.com">
                                            hello@skynettechnologies.com
                                          </a>
                                        </p>
                                      </section>
                                      <hr class="divider" />
                                      <section class="help">
                                        <p class="help-text">
                                          <strong>
                                            Facing any issues with SkynetAccessibility Scanner?
                                          </strong>
                                          Report a problem, we will get back to you very soon!
                                        </p>
                                        <a class="help-btn"
                                          href="https://www.skynettechnologies.com/report-accessibility-problem">
                                          Report a problem
                                        </a>
                                      </section>
                                    </div>
                                  </div>
                                </div>
                              </article>
                            </div>
                          </div>
                        </section>
                      </main>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Section 2 -->
        <div v-show="!showSection1" id="section2">
          <div class="dialog-off-canvas-main-canvas" data-off-canvas-main-canvas>
            <div id="page-wrapper">
              <div id="page">
                <div id="main-wrapper" class="layout-main-wrapper clearfix">
                  <div id="main" class="container">
                    <div class="row row-offcanvas row-offcanvas-left clearfix">
                      <main class="main-content col" id="content" role="main">
                        <section class="section">
                          <div id="main-content" tabindex="-1"></div>
                          <div id="block-skynettechnologies-content" class="block block-system block-system-main-block">
                            <div class="content">
                              <article data-history-node-id="529"
                                class="node node--type-page node--view-mode-full clearfix">
                                <div class="node__content clearfix">
                                  <div class="scanning-monitoring-app">
                                    <div class="accessibility-report">
                                      <div class="report-date">
                                        <label for="report-date">Report Date:</label>
                                        <select id="report-date">
                                          <option selected>{{ formattedLastScanDate }}</option>
                                        </select>
                                      </div>

                                      <section class="top-section">
                                        <div class="card score-card">
                                          <h3>Accessibility Score</h3>
                                          <div class="accessibility-score">
                                            <div class="score-value">{{ successPercentage }}%</div>
                                            <span class="status-text" :class="statusClass">
                                              {{ statusText }}
                                            </span>
                                          </div>
                                          <div class="progress-bar">
                                            <div class="progress-fill" :style="{ width: successPercentage + '%' }">
                                            </div>
                                          </div>
                                          <p class="note">
                                            Automated Accessibility score has limitations. We recommend
                                            Manual Accessibility Audit.
                                          </p>
                                        </div>

                                        <div class="card pages-card">
                                          <h3>Web Pages Scanned</h3>
                                          <div class="pages-value">{{ totalScanPages }}</div>
                                          <div class="progress-bar">
                                            <div class="progress-fill" :style="{ width: progressWidth + '%' }"></div>
                                          </div>
                                          <p class="note">
                                            {{ totalScanPages }} pages scanned out of {{ totalPages }}
                                          </p>
                                        </div>
                                      </section>

                                      <section class="wcag-section">
                                        <div class="wcag-header">
                                          <h3>WCAG 2.1/2.2</h3>
                                          <button @click="openViolationLink" class="view-btn">
                                            View all Violations
                                            <svg xmlns="http://www.w3.org/2000/svg" width="6" height="10"
                                              viewBox="0 0 6 10" fill="none">
                                              <path
                                                d="M6 5.00002C6 5.17924 5.92797 5.35843 5.78422 5.49507L1.25832 9.79486C0.970413 10.0684 0.503627 10.0684 0.21584 9.79486C-0.0719468 9.52145 -0.0719468 9.07807 0.21584 8.80452L4.22061 5.00002L0.21598 1.19549C-0.0718073 0.921968 -0.0718073 0.478632 0.21598 0.205242C0.503767 -0.0684128 0.970553 -0.0684128 1.25846 0.205242L5.78436 4.50496C5.92814 4.64166 6 4.82086 6 5.00002Z"
                                                fill="white" />
                                            </svg>
                                          </button>
                                        </div>

                                        <div class="checks-grid">
                                          <div class="check-card failed">
                                            <span class="check-value">
                                              {{ data?.scan_details?.with_remediation?.total_fail ?? 0 }}
                                            </span>
                                            <span class="check-label">Failed Checks</span>
                                          </div>

                                          <div class="check-card passed">
                                            <span class="check-value">
                                              {{ data?.scan_details?.with_remediation?.total_success ?? 0 }}
                                            </span>
                                            <span class="check-label">Passed Checks</span>
                                          </div>

                                          <div class="check-card na">
                                            <span class="check-value">
                                              {{ data?.scan_details?.with_remediation?.severity_counts?.Not_Applicable
                                              ?? 0 }}
                                            </span>
                                            <span class="check-label">N/A Checks</span>
                                          </div>
                                        </div>

                                        <hr class="divider" />

                                        <div class="violations-grid">
                                          <div class="violation-card" v-for="level in ['A', 'AA', 'AAA']" :key="level">
                                            <span class="violation-title">Level {{ level }}</span>
                                            <span class="violation-count">
                                              <span>
                                                {{
                                                  data?.scan_details?.with_remediation?.criteria_counts?.[level] ?? 0
                                                }}
                                              </span> violations
                                            </span>
                                          </div>
                                        </div>
                                      </section>

                                      <br />
                                      <button class="back-btn" @click="goBack">
                                        Back
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </article>
                            </div>
                          </div>
                        </section>
                      </main>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      data: {},
      plans: [],
      loading: true,
      error: '',
      showSection1: true,
      isAnnual: false
    }
  },
  computed: {
    isExpired() {
      return this.data.end_date && new Date(this.data.end_date) < new Date()
    },
    formattedLastScanDate() {
      return this.data.last_scan
        ? new Date(this.data.last_scan).toLocaleDateString("en-US", {
          day: "numeric",
          month: "long",
          year: "numeric"
        })
        : ""
    },
    formattedEndDate() {
      return this.data.end_date
        ? new Date(this.data.end_date).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric"
        })
        : ""
    },
    successPercentage() {
      return this.data?.success_percentage ?? 0
    },
    statusClass() {
      const percentage = this.successPercentage
      if (percentage >= 0 && percentage < 50) return "not-compliant"
      if (percentage >= 50 && percentage < 85) return "semi-compliant"
      if (percentage >= 85) return "compliant"
      return ""
    },
    statusText() {
      const percentage = this.successPercentage
      if (percentage >= 0 && percentage < 50) return "Not Compliant"
      if (percentage >= 50 && percentage < 85) return "Semi Compliant"
      if (percentage >= 85) return "Compliant"
      return ""
    },
    totalScanPages() {
      return this.data?.total_scan_pages ?? 0
    },
    totalPages() {
      return this.data?.total_pages ?? 0
    },
    progressWidth() {
      return this.totalPages > 0 ? (this.totalScanPages / this.totalPages) * 100 : 0
    }
  },
  async mounted() {
    await this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        const websiteName = window.location.hostname
        const encodedDomain = btoa(websiteName)

        // Register domain
        await fetch("https://skynetaccessibilityscan.com/api/register-domain-platform", {
          method: "POST",
          body: new URLSearchParams({
            website: encodedDomain,
            platform: "Gridsome",
            is_trial_period: 1,
            name: websiteName,
            email: `no-reply@${websiteName}`,
            company_name: websiteName,
            package_type: "10-pages",
          }),
        })

        // Get Scan Detail
        const resScan = await fetch("https://skynetaccessibilityscan.com/api/get-scan-detail", {
          method: "POST",
          body: new URLSearchParams({ website: encodedDomain }),
        })
        const scanResult = await resScan.json()

        const row = scanResult?.data?.[0] || {}
        let newData = {
          domain: row.domain || "",
          fav_icon: row.fav_icon || "",
          url_scan_status: row.url_scan_status || 0,
          scan_status: row.scan_status || 0,
          total_selected_pages: row.total_selected_pages || 0,
          total_last_scan_pages: row.total_last_scan_pages || 0,
          total_pages: row.total_pages || 0,
          last_url_scan: row.last_url_scan || 0,
          total_scan_pages: row.total_scan_pages || 0,
          last_scan: row.last_scan || null,
          next_scan_date: row.next_scan_date || null,
          success_percentage: row.success_percentage || "0",
          scan_violation_total: row.scan_violation_total || "0",
          total_violations: row.total_violations || 0,
          package_name: row.name || "",
          package_id: row.package_id || "",
          page_views: row.page_views || "",
          package_price: row.package_price || "",
          subscr_interval: row.subscr_interval || "",
          end_date: row.end_date || "",
          website_id: row.website_id || "",
          is_trial_period: row.is_trial_period || "",
          dashboard_link: scanResult.dashboard_link || "",
          total_fail_sum: row.total_fail_sum || "",
          is_expired: row.is_expired || "",
        }

        // Get Scan Count
        const resCount = await fetch("https://skynetaccessibilityscan.com/api/get-scan-count", {
          method: "POST",
          body: new URLSearchParams({ website: encodedDomain }),
        })
        const result1 = await resCount.json()

        const withRem = result1?.scan_details?.with_remediation || []
        const withoutRem = result1?.scan_details?.without_remediation || []
        const widgetPurchased = result1?.widget_purchased ?? false

        newData.scan_details = {
          with_remediation:
            widgetPurchased === false || widgetPurchased === "false" || widgetPurchased == 0
              ? withoutRem
              : withRem,
        }

        // Get Packages List
        const resPackages = await fetch("https://skynetaccessibilityscan.com/api/packages-list", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ website: encodedDomain }),
        })
        const decoded = await resPackages.json()

        const websiteId = newData.website_id || ""
        let activePackageId = newData.package_id || ""
        let activeInterval = newData.subscr_interval || ""
        const allowedNames = ["Small Site", "Medium Site", "Large Site", "Extra Large Site"]
        const todayStr = new Date().toISOString().split("T")[0]

        // Determine active/expired
        if (decoded.current_active_package && decoded.current_active_package[websiteId]) {
          const pkg = decoded.current_active_package[websiteId]
          const endDate = pkg.end_date ? new Date(pkg.end_date).toISOString().split("T")[0] : null

          if (endDate === todayStr && decoded.expired_package_detail?.[websiteId]) {
            const expired = decoded.expired_package_detail[websiteId]
            newData.expired_package = expired
            activePackageId = expired.package_id
            activeInterval = expired.subscr_interval
          } else {
            activePackageId = pkg.package_id
            activeInterval = pkg.subscr_interval
          }
        } else if (decoded.expired_package_detail?.[websiteId]) {
          const expired = decoded.expired_package_detail[websiteId]
          newData.expired_package = expired
          activePackageId = expired.package_id
          activeInterval = expired.subscr_interval
        }

        // Final price
        const activeData = decoded.current_active_package
          ? decoded.current_active_package
          : decoded.expired_package_detail
        if (activeData) {
          const firstKey = Object.keys(activeData)[0]
          if (firstKey) newData.final_price = activeData[firstKey]?.final_price || 0
        }

        // Build plans
        const allPlans = []
        for (const plan of decoded.Data || []) {
          if (allowedNames.includes(plan.name)) {
            const packageId = plan.id
            let action = "upgrade"
            if (packageId === activePackageId) {
              const endDateStr = newData.end_date
              const endDate = endDateStr ? new Date(endDateStr) : null
              if (endDate && new Date() <= endDate) action = "cancel"
              else action = "upgrade"
            }

            plan.action = action

            // Fetch violation link
            const linkRes = await fetch(
              "https://skynetaccessibilityscan.com/api/generate-plan-action-link",
              {
                method: "POST",
                body: new URLSearchParams({
                  website_id: websiteId,
                  current_package_id: activePackageId,
                  action: "violation",
                }),
              }
            )
            const linkJson = await linkRes.json()
            newData.violation_link = linkJson?.action_link || "#"

            allPlans.push(plan)
          }
        }

        newData.activePackageId = activePackageId
        newData.websiteId = websiteId

        this.data = newData
        this.plans = allPlans
      } catch (err) {
        console.error("Error fetching scan data:", err)
        this.error = "Error fetching scan data"
      } finally {
        this.loading = false
      }
    },

    handleUpgradeClick(planId, actionType, interval) {
      const websiteId = this.data.website_id
      const payload = {
        website_id: websiteId,
        current_package_id: this.data.package_id,
        action: actionType,
      }
      if (actionType === "upgrade") {
        payload.package_id = planId
        payload.interval = interval
      }

      const formBody = new URLSearchParams(payload).toString()
      const newWindow = window.open("", "_blank")

      fetch(
        "https://skynetaccessibilityscan.com/api/generate-plan-action-link",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: formBody,
        }
      )
        .then((res) => res.json())
        .then((resp) => {
          const redirectUrl = resp.action_link || resp.url
          if (redirectUrl) {
            newWindow.location.href = redirectUrl
          } else {
            newWindow.close()
            alert("No link returned from API")
          }
        })
        .catch((err) => console.error("API Error:", err))
    },

    showDetails() {
      this.showSection1 = false
    },

    goBack() {
      this.showSection1 = true
    },

    openViolationLink() {
      const url = this.data?.violation_link ?? "#"
      window.open(url, "_blank")
    }
  }
}
</script>

<style scoped>
/* Add your CSS styles here */
.loader-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.error-message {
  text-align: center;
  padding: 20px;
  color: red;
}

.loader {
  border: 6px solid #f3f3f3;
  border-top: 6px solid #3f51b5;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>