# 第三方接口示例

## **JWT 令牌**

eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJ1c2VyX2lkIjoxNCwidXNlcm5hbWUiOiJcdTlhZDhcdTY3NDNcdTVmZTAiLCJwaG9uZSI6InNodHk4MDAwMSIsImluc3RpdHV0aW9uX2lkIjoiTFNKWTAwMSIsImluc3RpdHV0aW9uX25hbWUiOiJcdTYyYzlcdTg0MjhcdTVlMDJcdTgwNGNcdTRlMWFcdTYyODBcdTgwZmRcdTU3ZjlcdThiYWRcdTRlMmRcdTVmYzMiLCJyb2xlIjoidHJhaW5lZSIsInBlcm1pc3Npb25zIjpbImNvdXJzZV9sZWFybiIsImV4YW1fcGFydGljaXBhdGUiLCJjZXJ0X3F1ZXJ5Il0sImV4cCI6MTc4MDkwOTE1NiwiaXNzIjoiaHR0cHM6Ly90cmFpbmluZy5sYXNhLmdvdi5jbiJ9.dMRfwmhaaXbIE3j-7pigBA2nTodpSraJYrwv0MhRQViOFD83kTRzitgXyiIBtQbF6SDXESQjQp-l6XaR2uDG5wE-xj6wUovu4F0vNiMylsVvPyucrmHpcPy-IqwkUTZH9yB67CsysSb6NhumbktIiqjdAdyORSVAKt8q4nYJVYJ9kTwZpYgq47EIgotMnD-2ZKBvF-rlg8GddesoOMV4d0Mo2TKIiYu-TlBc55FmzQoAZsowM1bOVC6DP\_IKvhinf\_3K4L6SP2eptoEjU9j-BNnPzkTNZl6-48n8LsiPDlmFIlMtUXAjl4LTs-XbpFWjrh2Odlgf8dveR4Y5jYKKFA

### Header
{
  "typ": "JWT",
  "alg": "RS256"
}

### Playload
{
  "user_id": 14,
  "username": "高权忠",
  "phone": "shty80001",
  "institution_id": "LSJY001",
  "institution_name": "拉萨市职业技能培训中心",
  "role": "trainee",
  "permissions": [
    "course_learn",
    "exam_participate",
    "cert_query"
  ],
  "exp": 1780909156,
  "iss": "https://training.lasa.gov.cn"
}

### 2.1 接口通用信息

- **基础 URL**: `shturl\.cc/hNjKDwAOSDzsH4Z231KPZNHDQlQo70588O5peqKubWgX1dmqfzGgpo`
- **Token 参数**: `/tokens/\{token\}`（token 为 PHP JWT 加密字符串）
- **Method**: GET
- **统一响应格式**:

```typescript
interface ApiResponse<T> {
    states: string;   // 状态 ok/no
    codes: string;    // 状态码 500代表成功，其他为错误编码
    msgs: T;          // 业务数据内容
}
```

- 常见错误响应示例：

```JSON
{"states":"no","codes":"1001","msgs":"tokens不存在！"}
```

### 2.2 求职者培训数据接口（resTraining）

#### 2.2.1 接口参数

| 参数     | 示例          | 说明              |
| ------ | ----------- | --------------- |
| tokens | JWT 加密字符串   | PHP JWT 加密的身份令牌 |
| types  | resTraining | 接口类型固定值         |

#### 2.2.2 响应数据结构（msgs）

| 分类     | 参数        | 必要性 | 说明         |
| ------ | --------- | --- | ---------- |
| course | id        | 必须  | 唯一值，自增长 ID |
| <br /> | customId  | 非必须 | 客户 ID      |
| <br /> | courseId  | 非必须 | 课程 ID      |
| <br /> | staffId   | 非必须 | 个人 ID      |
| <br /> | nums      | 非必须 | 序号         |
| <br /> | name      | 必须  | 课程名称       |
| <br /> | details   | 必须  | 课程介绍       |
| <br /> | times     | 必须  | 课程时长（秒）    |
| <br /> | trainDate | 必须  | 培训日期       |
| <br /> | startTime | 必须  | 培训开始时间     |
| <br /> | endTime   | 必须  | 培训结束时间     |
| <br /> | grades    | 必须  | 培训成绩       |
| <br /> | certif    | 非必须 | 证书路径       |
| <br /> | degrees   | 必须  | 证书名称       |
| grades | id        | 必须  | 唯一值，自增长 ID |
| <br /> | customId  | 非必须 | 客户 ID      |
| <br /> | courseId  | 非必须 | 课程 ID      |
| <br /> | staffId   | 非必须 | 个人 ID      |
| <br /> | nums      | 非必须 | 序号         |
| <br /> | name      | 必须  | 课程名称       |
| <br /> | details   | 必须  | 课程介绍       |
| <br /> | times     | 必须  | 课程时长（秒）    |
| <br /> | trainDate | 必须  | 培训日期       |
| <br /> | startTime | 必须  | 培训开始时间     |
| <br /> | endTime   | 必须  | 培训结束时间     |
| <br /> | grades    | 必须  | 培训成绩       |
| certi  | id        | 必须  | 唯一值，自增长 ID |
| <br /> | customId  | 非必须 | 客户 ID      |
| <br /> | courseId  | 非必须 | 课程 ID      |
| <br /> | staffId   | 非必须 | 个人 ID      |
| <br /> | nums      | 非必须 | 序号         |
| <br /> | name      | 必须  | 课程名称       |
| <br /> | details   | 必须  | 课程介绍       |
| <br /> | times     | 必须  | 课程时长（秒）    |
| <br /> | trainDate | 必须  | 培训日期       |
| <br /> | startTime | 必须  | 培训开始时间     |
| <br /> | endTime   | 必须  | 培训结束时间     |
| <br /> | grades    | 必须  | 培训成绩       |
| <br /> | certif    | 非必须 | 证书路径       |
| <br /> | degrees   | 必须  | 证书名称       |

#### 2.2.3 调用示例

```bash
curl -s "https://tytmp.com/lscdp/public/index.php/apis/Index/index/types/resTraining/tokens/eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJ1c2VyX2lkIjoxNCwidXNlcm5hbWUiOiJcdTlhZDhcdTY3NDNcdTVmZTAiLCJwaG9uZSI6InNodHk4MDAwMSIsImluc3RpdHV0aW9uX2lkIjoiTFNKWTAwMSIsImluc3RpdHV0aW9uX25hbWUiOiJcdTYyYzlcdTg0MjhcdTVlMDJcdTgwNGNcdTRlMWFcdTYyODBcdTgwZmRcdTU3ZjlcdThiYWRcdTRlMmRcdTVmYzMiLCJyb2xlIjoidHJhaW5lZSIsInBlcm1pc3Npb25zIjpbImNvdXJzZV9sZWFybiIsImV4YW1fcGFydGljaXBhdGUiLCJjZXJ0X3F1ZXJ5Il0sImV4cCI6MTc4MDkwOTE1NiwiaXNzIjoiaHR0cHM6Ly90cmFpbmluZy5sYXNhLmdvdi5jbiJ9.dMRfwmhaaXbIE3j-7pigBA2nTodpSraJYrwv0MhRQViOFD83kTRzitgXyiIBtQbF6SDXESQjQp-l6XaR2uDG5wE-xj6wUovu4F0vNiMylsVvPyucrmHpcPy-IqwkUTZH9yB67CsysSb6NhumbktIiqjdAdyORSVAKt8q4nYJVYJ9kTwZpYgq47EIgotMnD-2ZKBvF-rlg8GddesoOMV4d0Mo2TKIiYu-TlBc55FmzQoAZsowM1bOVC6DP_IKvhinf_3K4L6SP2eptoEjU9j-BNnPzkTNZl6-48n8LsiPDlmFIlMtUXAjl4LTs-XbpFWjrh2Odlgf8dveR4Y5jYKKFA" 2>&1
```

#### 2.2.4 响应示例

```json

{
    "states":"ok",
    "codes":"500",
    "msgs":{
        "course":[
            {
                "id":2,
                "customId":1,
                "staffId":14,
                "nums":0,
                "name":"办公软件实操培训",
                "details":"针对职场新人开展的办公软件专项培训，涵盖Word文档排版、Excel数据统计与函数应用、PowerPoint演示文稿制作，重点讲解日常工作中高频使用的技巧，解决文档排版混乱、数据计算繁琐、演示文稿缺乏设计感等问题，帮助学员快速提升办公效率，适应职场办公需求。",
                "times":"2",
                "trainDate":"2026-05-13",
                "grades":"22",
                "certif":"22",
                "degrees":null,
                "remarks":null,
                "userId":0,
                "addTime":"2026-05-13 09:50:33",
                "editTime":null,
                "deleted":0
            },
            {
                "id":1,
                "customId":1,
                "staffId":14,
                "nums":0,
                "name":"管理能力培训",
                "details":"面向基层管理者的能力提升培训，内容包括团队沟通技巧、任务分配与执行、员工激励方法、冲突解决策略等，通过案例分析、小组讨论、模拟演练等方式，帮助管理者掌握科学的管理方法，提升团队凝聚力和工作执行力，推动团队目标高效达成。",
                "times":"22",
                "trainDate":"2026-05-13",
                "grades":"100",
                "certif":"",
                "degrees":null,
                "remarks":null,
                "userId":0,
                "addTime":"2026-05-13 09:44:33",
                "editTime":null,
                "deleted":0
            }
        ],
        "grades":[],
        "certi":[]
    }
}

```

### 2.3 个人履历信息接口（resResume）

#### 2.3.1 接口参数

| 参数     | 示例        | 说明              |
| ------ | --------- | --------------- |
| tokens | JWT 加密字符串 | PHP JWT 加密的身份令牌 |
| types  | resResume | 接口类型固定值         |

#### 2.3.2 响应数据结构（msgs）

| 分类     | 参数        | 必要性 | 说明         |
| ------ | --------- | --- | ---------- |
| jobXs  | id        | 必须  | 唯一值，自增长 ID |
| <br /> | customId  | 非必须 | 客户 ID      |
| <br /> | staffId   | 非必须 | 个人 ID      |
| <br /> | nums      | 非必须 | 序号         |
| <br /> | startDate | 必须  | 开始日期       |
| <br /> | endDate   | 必须  | 结束日期       |
| <br /> | units     | 必须  | 工作单位       |
| <br /> | position  | 必须  | 岗位         |
| <br /> | subors    | 必须  | 下属人数       |
| <br /> | remarks   | 必须  | 职责业绩       |
| proje  | id        | 必须  | 唯一值，自增长 ID |
| <br /> | customId  | 非必须 | 客户 ID      |
| <br /> | staffId   | 非必须 | 个人 ID      |
| <br /> | nums      | 非必须 | 序号         |
| <br /> | name      | 必须  | 项目名称       |
| <br /> | startDate | 必须  | 开始日期       |
| <br /> | endDate   | 必须  | 结束日期       |
| <br /> | units     | 必须  | 工作单位       |
| <br /> | position  | 必须  | 岗位         |
| <br /> | describe  | 必须  | 项目描述       |
| <br /> | duties    | 必须  | 项目职责       |
| <br /> | grades    | 必须  | 项目业绩       |

#### 2.3.3 调用示例

```bash
curl -s "https://tytmp.com/lscdp/public/index.php/apis/Index/index/types/resResume/tokens/eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJ1c2VyX2lkIjoxNCwidXNlcm5hbWUiOiJcdTlhZDhcdTY3NDNcdTVmZTAiLCJwaG9uZSI6InNodHk4MDAwMSIsImluc3RpdHV0aW9uX2lkIjoiTFNKWTAwMSIsImluc3RpdHV0aW9uX25hbWUiOiJcdTYyYzlcdTg0MjhcdTVlMDJcdTgwNGNcdTRlMWFcdTYyODBcdTgwZmRcdTU3ZjlcdThiYWRcdTRlMmRcdTVmYzMiLCJyb2xlIjoidHJhaW5lZSIsInBlcm1pc3Npb25zIjpbImNvdXJzZV9sZWFybiIsImV4YW1fcGFydGljaXBhdGUiLCJjZXJ0X3F1ZXJ5Il0sImV4cCI6MTc4MDkwOTE1NiwiaXNzIjoiaHR0cHM6Ly90cmFpbmluZy5sYXNhLmdvdi5jbiJ9.dMRfwmhaaXbIE3j-7pigBA2nTodpSraJYrwv0MhRQViOFD83kTRzitgXyiIBtQbF6SDXESQjQp-l6XaR2uDG5wE-xj6wUovu4F0vNiMylsVvPyucrmHpcPy-IqwkUTZH9yB67CsysSb6NhumbktIiqjdAdyORSVAKt8q4nYJVYJ9kTwZpYgq47EIgotMnD-2ZKBvF-rlg8GddesoOMV4d0Mo2TKIiYu-TlBc55FmzQoAZsowM1bOVC6DP_IKvhinf_3K4L6SP2eptoEjU9j-BNnPzkTNZl6-48n8LsiPDlmFIlMtUXAjl4LTs-XbpFWjrh2Odlgf8dveR4Y5jYKKFA" 2>&1
```

#### 2.3.4 响应示例

```json
{
    "states":"ok",
    "codes":"500",
    "msgs":{
        "jobXs":[
            {
                "id":3,
                "customId":1,
                "staffId":14,
                "nums":0,
                "startDate":"2026-05-12",
                "endDate":"2026-05-29",
                "units":"上海益培科技有限公司",
                "position":"联合-创始人",
                "subors":"10",
                "remarks":"技术合伙人工作职责：\r\n1、负责平台的系统架构与技术选型，根据公司资源与团队情况，搭建出支持业务的平台架构，该架构可满足2年左右的业务发展，后续需升级；\r\n2、承担部分企业教育O2O平台的市场分析、产品分析、产品设计工作，引入敏捷开发和测试模式，把控产品风险。\r\n3、负责系统需求分析，团队管理工作，包含规范化、产品敏捷式开发与测试推进，同时担负核心功能和算法的编写工作。\r\n4、参与并负责平台部分运营过程中的沟通与协调工作，通过技术推动产品推广与传播，如：SEO、微信运营。\r\n",
                "userId":0,
                "addTime":"2026-05-12 21:08:07",
                "editTime":null,
                "deleted":0
            },
            {
                "id":2,
                "customId":1,
                "staffId":14,
                "nums":0,
                "startDate":"2026-05-12",
                "endDate":"2026-05-21",
                "units":"诺姆四达投资集团有限公司",
                "position":"产品经理部 · 平台产品经理",
                "subors":"10",
                "remarks":"该岗位虽然属于产品经理的岗位，但还涉及到技术与运营方面的职责。该岗位的职责业绩如下：\r\n1、实现平台从0到1的过程，最终该平台实现融合测评、360度评估与内部资料协同的一体化管理平台。\r\n2、实现平台架构的标准化、规范化与可扩展性，基于thinkPHP进行前端和后端封装，至少减少开发人20%的工作量，中间包含\r\n2017\/07-至今\r\n2016\/04-2017\/06\r\n2014\/07-2016\/04\r\n报表、邮件、短信等技术封装。\r\n3、打破部门壁垒，优化产品流程，规范产品调研、规划、研发等一系列工作，简化流程，加快产品迭代升级，尤其是敏捷模式的\r\n引入，小步快跑，产品不断迭代升级，降低平台风险。\r\n4、产品平台上线4个月，销售收入达到100万，其中60%左右为老客户升级转化，剩下为新客户，该阶段在运营推广与运营、跨\r\n部门沟通与协同还需提供。\r\n5、通过对数据分析产品升级与简化流程，提高协同效率降低了执行成本，每年降低约15%左右的成本。\r\n",
                "userId":0,
                "addTime":"2026-05-12 21:07:25",
                "editTime":null,
                "deleted":0
            },
            {
                "id":1,
                "customId":1,
                "staffId":14,
                "nums":0,
                "startDate":"2026-05-12",
                "endDate":"2026-05-31",
                "units":"诺姆四达投资集团有限公司",
                "position":"技术主管",
                "subors":"12",
                "remarks":"在这个阶段分别担任过工程师、项目经理、技术主管、产品主管，职责业绩为：\r\n1、负责技术团队的建设与管理工作，如系统架构标准化与规范化，同时进行技术指导、工作分配、考核等。\r\n2、IT移植项目经理：中间负责了神华集团、工商银行、大唐集团、吉利汽车等360度评估与绩效考核项目工作。\r\n3、负责老版系统的升级和维护工作，负责技术人员和产品人员管理工作，与业务部门沟通，主导了沟通与协调流程建设，并开发\r\n了简易资料协同系统。\r\n4、期间带领团队搭建了针对移植项目的系统架构，如基于thinkphp3.1.3的PHP语言系统架构和基于spring3+hibernate+struts2的\r\nJava架构，目前java架构已经更换为Spring4+Spring MVC+MyBatis,PHP架构也已经更换为thinkphp3.2.3和Yii2了。\r\n",
                "userId":0,
                "addTime":"2026-05-12 21:06:25",
                "editTime":"2026-05-13 09:06:44",
                "deleted":0
            }
        ],
        "exper":[],
        "proje":[
            {
                "id":3,
                "customId":1,
                "staffId":14,
                "nums":0,
                "name":"企业教育O2O平台",
                "position":"技术合伙人",
                "units":"上海腾艳科技",
                "startDate":"2026-05-12",
                "endDate":"2026-05-24",
                "describe":"为了解决企业准确把握的培训需求，方便找到相关的讲师资源。同时，帮助讲师了解企业培训需求，更便捷与精准的链接企业。同时结合团队成员十多年人力资源企业服务经验，因此开发出针对解决企业和讲师痛点的在线企业教育O2O平台，该平台涵盖的模块有：诊断能力提升与问题解决培训诊断系统、讲师课程管理系统、企业管理系统等。同时，平台中采用缓存技术，提高系统并发数，可大幅提升同时在线用户数。",
                "duties":"1、负责集团全面测评管理平台的规划、设计、开发、上线与运营，整合目前现有的产品。\r\n2、协调与设计、开发、测试、市场部等部门的工作，规范和完善沟通与协调机制，加快产品上线和迭代升级。\r\n3、负责并参与产品技术方案的选型，技术为产品服务，同时，确保技术有更好扩展性以完成产品的扩展。\r\n4、负责搭建了新的架构，该架构具有高并发、高扩展性、高兼容性的特点。该架构基于thinkphp3.2.3进行了封装和优化,封装的架构解决邮件、短信、并发、图表报告等问题，可简化技术人员30%重复性的工作，提升了产品研发效率。",
                "grades":" 1、负责平台的系统架构与技术选型，根据公司资源与团队情况，搭建出支持业务的平台架构，该架构可满足2年左右的业务发展，后续需升级；\r\n2、承担部分企业教育O2O平台的市场分析、产品分析、产品设计工作，引入敏捷开发和测试模式，把控产品风险。\r\n3、负责系统需求分析，团队管理工作，包含规范化、产品敏捷式开发与测试推进，同时担负核心功能和算法的编写工作。\r\n4、参与并负责平台部分运营过程中的沟通与协调工作，通过技术推动产品推广与传播，如：SEO、微信运营。",
                "remarks":null,
                "userId":0,
                "addTime":"2026-05-12 23:10:14",
                "editTime":null,
                "deleted":0
            },
            {
                "id":2,
                "customId":1,
                "staffId":14,
                "nums":0,
                "name":"人才评价管理平台",
                "position":"平台负责人",
                "units":"诺姆四达",
                "startDate":"2026-05-12",
                "endDate":"2026-05-30",
                "describe":"该平台作为一个集成客户管理、资料共享、题库管理、人才测评和360度评估的在线平台，为客户提供一站式的服务管理平台，该平台借鉴Saas（软件暨服务）的设计模式，为用户提供更好的服务。该平台后台管理提供更多自定义功能，增加了整个平台的灵活性。\r\n该平台在技术方案上采用基于thinkphp3.1.3封装的架构，封装的架构解决邮件、短信、并发、图表报告等问题，至少减少开发人员30%的工作量。同时，兼容多种主流浏览器，并且支持iPad、手机等移动设备，在场景化的应用上采用二维码技术，以扫码进入平台提升用户体验。同时，后台采用报表与图表技术，通过多样性的图形界面全面展现客户数据。\r\n该平台提供通用的接口，方便与其他平台进行对接，目前已提供与51job、大易、智联等招聘系统的对接接口，同时，也提供移动端对接接口，以扩大该平台的用户群体。",
                "duties":"1、负责集团测评管理平台的规划、设计、开发、上线与运营，整合目前现有的产品。\r\n2、协调与设计、开发、测试、市场部等部门的工作，规范和完善沟通与协调机制，加快产品上线和迭代升级。\r\n3、负责并参与产品技术方案的选型，技术为产品服务，同时，确保技术有更好扩展性以完成产品的扩展。",
                "grades":" 1、把业务产品整合在一起，为客户提供一站式服务管理平台。\r\n2、把内部资料共享、营销试用集中平台上，通过平台连接产品相关部门。\r\n3、改进和优化平台，降低执行成本，增加互联网推广，以达到开源节流。\r\n4、基于thinkphp3.1.3 +jquery+bootstarp进行封装和优化,封装的架构解决邮件、短信、并发、图表报告等问题，至少减少开发人员25%的工作量。\r\n",
                "remarks":null,
                "userId":0,
                "addTime":"2026-05-12 23:09:09",
                "editTime":null,
                "deleted":0
            },
            {
                "id":1,
                "customId":1,
                "staffId":14,
                "nums":0,
                "name":"绩效考核产品",
                "position":"项目经理及技术架构师",
                "units":"诺姆四达",
                "startDate":"2026-05-12",
                "endDate":"2026-05-31",
                "describe":"该产品是针对企业绩效考核的工具性产品，由诺姆四达副总裁、神华集团人力资源部总经理担任产品经理，引用神华集团多年绩效考核经验，同时借用诺姆四达多年360度评价的经验，保证了绩效评估更加科学。\r\n该产品通过多种不同的评价方法，运用归一算法规避人员评价标准不统一的问题，同时采用记分卡方式，使数据更有效性，价值更高。该产品在功能设计方面更加灵活和人性化，如增加智能化评价关系匹配、评价人多种评价方法选择、多种图形化报表与报告等。\r\n",
                "duties":"该产品是诺姆四达集团将业务重点放在管理咨询方面后的全新产品，由0到1，对集团至关重要，我在该产品策划和实施中担任两个角色：项目经理和技术架构师。项目职责如下：\r\n1、将绩效产品落地，把产品构想转化为方案，领导及协调项目成员实施。\r\n2、作为360度评估产品的负责人，在绩效评估中借鉴和引入360度评估产品中好的经验和方法。\r\n3、根据绩效产品的需求，参与技术选型工作以及后期的项目设计、开发、测试和上线工作。",
                "grades":"1、完成产品从无到有的过程，使产品按照要求圆满落地实现。\r\n2、对360度评估进行借鉴和融合，使绩效考核系统的考核方式更加灵活。",
                "remarks":null,
                "userId":0,
                "addTime":"2026-05-12 23:07:14",
                "editTime":null,
                "deleted":0
            }
        ]
    }
}
```

### 2.4 个人基本信息接口（resBasics）

#### 2.4.1 接口参数

| 参数     | 示例        | 说明              |
| ------ | --------- | --------------- |
| tokens | JWT 加密字符串 | PHP JWT 加密的身份令牌 |
| types  | resBasics | 接口类型固定值         |

#### 2.4.2 响应数据结构（msgs）

| 参数        | 必要性 | 说明   |
| --------- | --- | ---- |
| name      | 必须  | 姓名   |
| sexs      | 必须  | 性别   |
| xueli     | 必须  | 学历   |
| phone     | 非必须 | 手机号码 |
| email     | 非必须 | 电子邮箱 |
| skills    | 必须  | 特长   |
| college   | 非必须 | 毕业院校 |
| major     | 非必须 | 所学专业 |
| degrees   | 非必须 | 学位   |
| brithDate | 非必须 | 出生日期 |
| ages      | 非必须 | 年龄   |
| nation    | 非必须 | 民族   |

#### 2.4.3 调用示例

```bash
curl -s "https://tytmp.com/lscdp/public/index.php/apis/Index/index/types/resBasics/tokens/eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJ1c2VyX2lkIjoxNCwidXNlcm5hbWUiOiJcdTlhZDhcdTY3NDNcdTVmZTAiLCJwaG9uZSI6InNodHk4MDAwMSIsImluc3RpdHV0aW9uX2lkIjoiTFNKWTAwMSIsImluc3RpdHV0aW9uX25hbWUiOiJcdTYyYzlcdTg0MjhcdTVlMDJcdTgwNGNcdTRlMWFcdTYyODBcdTgwZmRcdTU3ZjlcdThiYWRcdTRlMmRcdTVmYzMiLCJyb2xlIjoidHJhaW5lZSIsInBlcm1pc3Npb25zIjpbImNvdXJzZV9sZWFybiIsImV4YW1fcGFydGljaXBhdGUiLCJjZXJ0X3F1ZXJ5Il0sImV4cCI6MTc4MDkwOTE1NiwiaXNzIjoiaHR0cHM6Ly90cmFpbmluZy5sYXNhLmdvdi5jbiJ9.dMRfwmhaaXbIE3j-7pigBA2nTodpSraJYrwv0MhRQViOFD83kTRzitgXyiIBtQbF6SDXESQjQp-l6XaR2uDG5wE-xj6wUovu4F0vNiMylsVvPyucrmHpcPy-IqwkUTZH9yB67CsysSb6NhumbktIiqjdAdyORSVAKt8q4nYJVYJ9kTwZpYgq47EIgotMnD-2ZKBvF-rlg8GddesoOMV4d0Mo2TKIiYu-TlBc55FmzQoAZsowM1bOVC6DP_IKvhinf_3K4L6SP2eptoEjU9j-BNnPzkTNZl6-48n8LsiPDlmFIlMtUXAjl4LTs-XbpFWjrh2Odlgf8dveR4Y5jYKKFA" 2>&1
```

#### 2.4.4 响应示例

```json
{
    "states":"ok",
    "codes":"500",
    "msgs":{
        "name":"高权忠",
        "sexs":"男",
        "xueli":"本科",
        "phone":"13761669814",
        "email":"xiayanwen628@shturl.",
        "skills":null,
        "college":"复旦大学",
        "major":"计算机应用技术",
        "degrees":"工学学士",
        "brithDate":"1996-03-17",
        "ages":"30",
        "nation":"汉"
    }
}
```

