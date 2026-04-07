import {db} from "../firebase/firebase";
import {doc, setDoc} from "firebase/firestore";
import {
    CalculationPeriod,
    DeductionFrequency,
    DeductionType,
    RequestStatus,
    ShiftSelectionMode,
    Title,
    UserRole
} from "../types/enums";

export async function seedFirestore() {
    console.log("🌱 Firestore'a kapsamlı test verileri ekleniyor...");

    const users = [
        {
            id: 1,
            email: "ahmet@example.com",
            fullName: "Doç. Dr. Ahmet Yılmaz",
            title: Title.ASSOC,
            role: UserRole.DOCTOR,
            groupId: 1,
            city: "İstanbul",
            district: "Kadıköy",
            hospital: "Kadıköy Devlet Hastanesi",
            department: "Göz Hastalıkları",
            specialty: "Göz Hastalıkları",
            emailVerified: true,
            showTitlePublicly: true,
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: "aTrUTESlRaRItUOSRMsvh0f3BQC3",
            email: "ahabgu@gmail.com",
            fullName: "Prof. Dr. Mehmet Kaya",
            title: Title.PROF,
            role: UserRole.DOCTOR,
            groupId: 1,
            city: "İstanbul",
            district: "Kadıköy",
            hospital: "Kadıköy Devlet Hastanesi",
            department: "Kardiyoloji",
            specialty: "Kardiyoloji",
            emailVerified: true,
            showTitlePublicly: true,
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 3,
            email: "ayse@example.com",
            fullName: "Dr. Ayşe Demir",
            title: Title.DR,
            role: UserRole.DOCTOR,
            groupId: 1,
            city: "İstanbul",
            district: "Kadıköy",
            hospital: "Kadıköy Devlet Hastanesi",
            department: "Anestezi",
            specialty: "Anestezi ve Reanimasyon",
            emailVerified: true,
            showTitlePublicly: true,
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 4,
            email: "fatma@example.com",
            fullName: "Doç. Dr. Fatma Öz",
            title: Title.ASSOC,
            role: UserRole.DOCTOR,
            groupId: 2,
            city: "Ankara",
            district: "Çankaya",
            hospital: "Ankara Şehir Hastanesi",
            department: "Nöroloji",
            specialty: "Nöroloji",
            emailVerified: true,
            showTitlePublicly: true,
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 5,
            email: "ali@example.com",
            fullName: "Dr. Ali Çelik",
            title: Title.DR,
            role: UserRole.DOCTOR,
            groupId: 2,
            city: "Ankara",
            district: "Çankaya",
            hospital: "Ankara Şehir Hastanesi",
            department: "Ortopedi",
            specialty: "Ortopedi ve Travmatoloji",
            emailVerified: true,
            showTitlePublicly: true,
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];

    const groups = [
        {
            id: 1,
            name: "Kadıköy Göz Grubu",
            ownerId: 1,
            settingsId: 1,
            memberIds: [1, 2, 3],
            description: "Kadıköy Devlet Hastanesi doktorları için vardiya grubu",
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 2,
            name: "Ankara Şehir Hastanesi Grubu",
            ownerId: 4,
            settingsId: 2,
            memberIds: [4, 5],
            description: "Ankara Şehir Hastanesi doktorları vardiya grubu",
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];

    const settings = [
        {
            id: 1,
            name: "Standart Kadıköy Ayarları",
            totalFundAmount: 150000,
            totalShiftHours: 1200,
            defaultShiftMode: ShiftSelectionMode.SINGLE,
            calculationPeriod: CalculationPeriod.MONTHLY,
            enableNotifications: true,
            autoCalculateDeductions: true,
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 2,
            name: "Ankara Şehir Ayarları",
            totalFundAmount: 200000,
            totalShiftHours: 1600,
            defaultShiftMode: ShiftSelectionMode.MULTIPLE,
            calculationPeriod: CalculationPeriod.MONTHLY,
            enableNotifications: true,
            autoCalculateDeductions: true,
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];

    const shifts = [
        {
            id: 1,
            name: "Sabah Vardiyası",
            startHour: 8,
            endHour: 16,
            hourlyRate: 150,
            baseParticipationFee: 300,
            createdBy: 1,
            groupId: 1,
            isActive: true,
            createdAt: new Date()
        },
        {
            id: 2,
            name: "Akşam Vardiyası",
            startHour: 16,
            endHour: 24,
            hourlyRate: 180,
            baseParticipationFee: 350,
            createdBy: 1,
            groupId: 1,
            isActive: true,
            createdAt: new Date()
        },
        {
            id: 3,
            name: "Gece Vardiyası",
            startHour: 0,
            endHour: 8,
            hourlyRate: 200,
            baseParticipationFee: 400,
            createdBy: 1,
            groupId: 1,
            isActive: true,
            createdAt: new Date()
        },
        {
            id: 4,
            name: "Mesai Vardiyası",
            startHour: 17,
            endHour: 22,
            hourlyRate: 160,
            baseParticipationFee: 250,
            createdBy: 4,
            groupId: 2,
            isActive: true,
            createdAt: new Date()
        }
    ];

    const deductions = [
        {
            id: 1,
            name: "Gelir Vergisi",
            type: DeductionType.PERCENTAGE,
            value: 15,
            frequency: DeductionFrequency.MONTHLY,
            description: "Aylık gelir vergisi kesintisi",
            isActive: true,
            createdAt: new Date()
        },
        {
            id: 2,
            name: "SGK Primi",
            type: DeductionType.PERCENTAGE,
            value: 14,
            frequency: DeductionFrequency.MONTHLY,
            description: "Sosyal Güvenlik Kurumu primi",
            isActive: true,
            createdAt: new Date()
        },
        {
            id: 3,
            name: "Sendika Aidatı",
            type: DeductionType.FIXED_AMOUNT,
            value: 150,
            frequency: DeductionFrequency.MONTHLY,
            description: "Aylık sendika aidatı",
            isActive: true,
            createdAt: new Date()
        },
        {
            id: 4,
            name: "Yemek Bedeli",
            type: DeductionType.FIXED_AMOUNT,
            value: 25,
            frequency: DeductionFrequency.DAILY,
            description: "Günlük yemek bedeli",
            isActive: true,
            createdAt: new Date()
        }
    ];

    const requests = [
        {
            id: 1,
            userId: 1,
            groupId: 1,
            type: "ShiftChange",
            message: "Akşam vardiyasını almak istiyorum, sabah vardiyam yerine.",
            status: RequestStatus.PENDING,
            requestedDate: "2025-07-25",
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 2,
            userId: 2,
            groupId: 1,
            type: "VacationRequest",
            message: "15-20 Ağustos tarihleri arasında izin almak istiyorum.",
            status: RequestStatus.APPROVED,
            requestedDate: "2025-08-15",
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 3,
            userId: 3,
            groupId: 1,
            type: "ExtraShift",
            message: "Bu hafta ekstra vardiya alabilir miyim?",
            status: RequestStatus.PENDING,
            requestedDate: "2025-07-26",
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];

    const announcements = [
        {
            id: 1,
            groupId: 1,
            title: "Yeni Vardiya Planı",
            message: "Ağustos ayı vardiya planı yayımlandı. Lütfen kontrol ediniz.",
            authorId: 1,
            isImportant: true,
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 2,
            groupId: 1,
            title: "Ödeme Bildirimi",
            message: "Temmuz ayı ödemeleri 25 Temmuz'da hesaplara yatırılacaktır.",
            authorId: 1,
            isImportant: false,
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 3,
            groupId: 2,
            title: "Grup Toplantısı",
            message: "Aylık grup toplantımız 30 Temmuz Salı günü saat 14:00'te yapılacaktır.",
            authorId: 4,
            isImportant: true,
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];

    const dailyCalculations = [
        {
            id: 1,
            userId: 1,
            groupId: 1,
            date: "2025-07-24",
            shiftId: 1,
            isShared: false,
            baseAmount: 1200,
            calculatedFund: 1200,
            deductionIds: [1, 2, 3],
            totalDeductions: 348, // 15% + 14% + 150TL
            netAmount: 852,
            createdAt: new Date()
        },
        {
            id: 2,
            userId: 2,
            groupId: 1,
            date: "2025-07-24",
            shiftId: 2,
            isShared: false,
            baseAmount: 1440,
            calculatedFund: 1440,
            deductionIds: [1, 2, 3],
            totalDeductions: 417.6, // 15% + 14% + 150TL
            netAmount: 1022.4,
            createdAt: new Date()
        },
        {
            id: 3,
            userId: 3,
            groupId: 1,
            date: "2025-07-23",
            shiftId: 3,
            isShared: true,
            baseAmount: 1600,
            calculatedFund: 800, // Shared shift
            deductionIds: [1, 2, 3],
            totalDeductions: 382, // 15% + 14% + 150TL
            netAmount: 418,
            createdAt: new Date()
        }
    ];

    const monthlyPayments = [
        {
            id: 1,
            userId: 1,
            groupId: 1,
            month: "2025-07",
            totalShifts: 15,
            totalHours: 120,
            grossAmount: 18000,
            totalDeductions: 5220,
            netAmount: 12780,
            paidAt: null,
            isPaid: false,
            createdAt: new Date()
        },
        {
            id: 2,
            userId: 2,
            groupId: 1,
            month: "2025-07",
            totalShifts: 18,
            totalHours: 144,
            grossAmount: 25920,
            totalDeductions: 7516.8,
            netAmount: 18403.2,
            paidAt: null,
            isPaid: false,
            createdAt: new Date()
        },
        {
            id: 3,
            userId: 1,
            groupId: 1,
            month: "2025-06",
            totalShifts: 20,
            totalHours: 160,
            grossAmount: 24000,
            totalDeductions: 6960,
            netAmount: 17040,
            paidAt: new Date("2025-06-25"),
            isPaid: true,
            createdAt: new Date()
        }
    ];

    const notifications = [
        {
            id: 1,
            userId: 1,
            title: "Yeni Vardiya Ataması",
            message: "25 Temmuz sabah vardiyası size atandı.",
            type: "shift",
            isRead: false,
            createdAt: new Date()
        },
        {
            id: 2,
            userId: 2,
            title: "Ödeme Bildirimi",
            message: "Haziran ayı ödemeniz hesabınıza yatırıldı.",
            type: "payment",
            isRead: true,
            createdAt: new Date()
        },
        {
            id: 3,
            userId: 1,
            title: "Grup Duyurusu",
            message: "Yeni duyuru: Yeni Vardiya Planı",
            type: "announcement",
            isRead: false,
            createdAt: new Date()
        }
    ];

    const shiftAssignments = [
        {
            id: 1,
            userId: 1,
            shiftId: 1,
            groupId: 1,
            date: "2025-07-25",
            status: "assigned",
            isCompleted: false,
            createdAt: new Date()
        },
        {
            id: 2,
            userId: 2,
            shiftId: 2,
            groupId: 1,
            date: "2025-07-25",
            status: "assigned",
            isCompleted: false,
            createdAt: new Date()
        },
        {
            id: 3,
            userId: 3,
            shiftId: 3,
            groupId: 1,
            date: "2025-07-24",
            status: "completed",
            isCompleted: true,
            completedAt: new Date(),
            createdAt: new Date()
        }
    ];

    const collections = [
        {name: "users", data: users},
        {name: "groups", data: groups},
        {name: "settings", data: settings},
        {name: "shifts", data: shifts},
        {name: "deductions", data: deductions},
        {name: "requests", data: requests},
        {name: "announcements", data: announcements},
        {name: "dailyCalculations", data: dailyCalculations},
        {name: "monthlyPayments", data: monthlyPayments},
        {name: "notifications", data: notifications},
        {name: "shiftAssignments", data: shiftAssignments}
    ];

    try {
        for (const {name, data} of collections) {
            console.log(`📝 ${name} koleksiyonuna ${data.length} kayıt ekleniyor...`);

            for (const item of data) {
                try {
                    await setDoc(doc(db, name, item.id.toString()), item);
                    console.log(`✅ ${name}/${item.id} kaydedildi`);
                } catch (itemError) {
                    console.error(`❌ ${name}/${item.id} kaydedilemedi:`, itemError);
                    // Tek kayıt hatası tüm işlemi durdurmasın
                }
            }

            console.log(`✅ ${name} koleksiyonu tamamlandı.`);
        }

        console.log("🎉 Firestore'a tüm test verileri başarıyla eklendi!");
        console.log(`📊 Toplam ${collections.reduce((acc, col) => acc + col.data.length, 0)} kayıt eklendi.`);

    } catch (error) {
        console.error("❌ Veri ekleme sırasında hata oluştu:", error);

        // Detaylı hata analizi
        if (error.code === 'permission-denied') {
            console.error("🔒 Firestore güvenlik kuralları yazma izni vermiyor!");
            console.log("💡 Çözüm: Firebase Console > Firestore Database > Rules sekmesinde şu kuralı ekleyin:");
            console.log(`
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
      `);
        } else if (error.code === 'unavailable') {
            console.error("🌐 Firestore servisine bağlanılamıyor - internet bağlantısını kontrol edin");
        } else if (error.code === 'unauthenticated') {
            console.error("🔑 Firebase Authentication gerekli - önce giriş yapın");
        }

        throw error;
    }
}
